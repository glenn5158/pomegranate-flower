/**
 * 读取环境变量：优先使用进程环境变量，其次读取仓库根目录的 .env。
 * 这样 `pnpm build` 既支持在终端里临时设置变量，也支持预先写好 .env。
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

export function readEnv(name) {
  const fromProcess = process.env[name];
  if (fromProcess !== undefined && fromProcess !== '') return fromProcess;

  const envPath = path.resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return '';

  const lines = readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(new RegExp(`^\\s*(?:export\\s+)?${name}\\s*=\\s*(.*)$`));
    if (!match) continue;
    let value = match[1].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    return value;
  }
  return '';
}
