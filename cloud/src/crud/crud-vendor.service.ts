import { BadRequestException, Injectable } from '@nestjs/common';
import { Prisma, Vendor } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { encryptVendorSecretAtRest } from '../security/vendor-secret-crypto';
import { assertNonSecretVendorConfig } from '../security/vendor-config-policy';
import {
  getVendorAllowedOrigins,
  normalizeVendorAllowedOrigins,
  normalizeVendorBaseUrl,
} from '../vendor-url-policy';

type VendorPublicSource = Pick<
  Vendor,
  | 'id'
  | 'teamId'
  | 'name'
  | 'type'
  | 'baseUrl'
  | 'config'
  | 'username'
  | 'isActive'
  | 'startGoal'
  | 'createdAt'
  | 'updatedAt'
> &
  Partial<Pick<Vendor, 'password' | 'apiKey'>>;

// Do not forward Prisma operations or relation changes from request bodies.
function validateVendorFields(data: Record<string, unknown>) {
  for (const field of ['name', 'type', 'username', 'password', 'apiKey', 'startGoal']) {
    const value = data[field];
    if (value != null && typeof value !== 'string') {
      throw new BadRequestException('Invalid vendor field');
    }
  }
  if (data.isActive !== undefined && typeof data.isActive !== 'boolean') {
    throw new BadRequestException('Invalid vendor status');
  }
}

@Injectable()
export class CrudVendorService {
  constructor(private readonly prisma: PrismaService) {}

  async getVendor(id: string) {
    return this.prisma.vendor
      .findUnique({
        where: { id },
        select: {
          id: true,
          teamId: true,
          name: true,
          type: true,
          baseUrl: true,
          config: true,
          username: true,
          isActive: true,
          startGoal: true,
          createdAt: true,
          updatedAt: true,
        },
      })
      .then((vendor) => vendor && this.toPublicVendor(vendor));
  }

  async getVendors(teamId: string) {
    const vendors = await this.prisma.vendor.findMany({
      where: { teamId },
      orderBy: { name: 'asc' },
    });
    return vendors.map((vendor) => this.toPublicVendor(vendor));
  }

  private toPublicVendor(vendor: VendorPublicSource) {
    const config =
      vendor.config &&
      typeof vendor.config === 'object' &&
      !Array.isArray(vendor.config)
        ? vendor.config
        : {};
    return {
      id: vendor.id,
      teamId: vendor.teamId,
      name: vendor.name,
      type: vendor.type,
      baseUrl: vendor.baseUrl,
      allowedOrigins: getVendorAllowedOrigins(
        vendor.baseUrl,
        config.allowedOrigins,
      ),
      username: vendor.username ? '***' : null,
      hasPassword:
        vendor.password === undefined ? undefined : !!vendor.password,
      hasApiKey: vendor.apiKey === undefined ? undefined : !!vendor.apiKey,
      isActive: vendor.isActive,
      startGoal: vendor.startGoal || null,
      createdAt: vendor.createdAt,
      updatedAt: vendor.updatedAt,
    };
  }

  async createVendor(data: {
    teamId: string;
    name: string;
    type: string;
    baseUrl?: string;
    username?: string;
    password?: string;
    apiKey?: string;
    allowedOrigins?: string[];
    config?: Prisma.InputJsonObject;
    startGoal?: string;
  }) {
    validateVendorFields(data);
    const safeConfig = assertNonSecretVendorConfig(data.config);
    const baseUrl = normalizeVendorBaseUrl(data.baseUrl);
    const allowedOrigins = normalizeVendorAllowedOrigins(
      baseUrl,
      data.allowedOrigins ?? safeConfig?.allowedOrigins,
    );
    const vendor = await this.prisma.vendor.create({
      data: {
        teamId: data.teamId,
        name: data.name,
        type: data.type,
        baseUrl,
        username: data.username
          ? encryptVendorSecretAtRest(data.username)
          : data.username,
        password: data.password
          ? encryptVendorSecretAtRest(data.password)
          : data.password,
        apiKey: data.apiKey
          ? encryptVendorSecretAtRest(data.apiKey)
          : data.apiKey,
        config: { ...(safeConfig || {}), allowedOrigins },
        startGoal: data.startGoal,
      },
    });
    return this.toPublicVendor(vendor);
  }

  async updateVendor(
    id: string,
    data: {
      name?: string;
      type?: string;
      baseUrl?: string;
      username?: string;
      password?: string;
      apiKey?: string;
      allowedOrigins?: string[];
      config?: Prisma.InputJsonObject;
      isActive?: boolean;
      startGoal?: string;
    },
  ) {
    validateVendorFields(data);
    const safeConfig = assertNonSecretVendorConfig(data.config);
    const current = await this.prisma.vendor.findUnique({
      where: { id },
      select: { baseUrl: true, config: true },
    });
    if (!current) throw new Error('Vendor not found');
    const currentConfig =
      current.config &&
      typeof current.config === 'object' &&
      !Array.isArray(current.config)
        ? (current.config as Record<string, unknown>)
        : {};
    assertNonSecretVendorConfig(currentConfig);
    const baseUrl =
      data.baseUrl === undefined
        ? normalizeVendorBaseUrl(current.baseUrl)
        : normalizeVendorBaseUrl(data.baseUrl);
    const priorOrigins = Array.isArray(currentConfig.allowedOrigins)
      ? currentConfig.allowedOrigins
      : [];
    const allowedOrigins = normalizeVendorAllowedOrigins(
      baseUrl,
      data.allowedOrigins ?? safeConfig?.allowedOrigins ?? priorOrigins,
    );
    const updateData = {
      name: data.name,
      type: data.type,
      username: data.username,
      password: data.password,
      apiKey: data.apiKey,
      startGoal: data.startGoal,
      isActive: data.isActive,
      baseUrl,
      config: { ...currentConfig, ...(safeConfig || {}), allowedOrigins } as Prisma.InputJsonObject,
    };
    // Safety: never write masked placeholder values to the DB
    if (updateData.username === '***') updateData.username = undefined;
    if (updateData.password === '***') updateData.password = undefined;
    if (updateData.apiKey === '***') updateData.apiKey = undefined;
    for (const field of ['username', 'password', 'apiKey'] as const) {
      if (typeof updateData[field] === 'string' && updateData[field] !== '') {
        updateData[field] = encryptVendorSecretAtRest(updateData[field]);
      }
    }
    const vendor = await this.prisma.vendor.update({
      where: { id },
      data: updateData,
    });
    return this.toPublicVendor(vendor);
  }

  async deleteVendor(id: string) {
    await this.prisma.vendor.delete({ where: { id } });
    return { success: true };
  }
}
