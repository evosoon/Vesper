import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, '请填写邮箱')
    .email('邮箱格式不正确'),
  password: z
    .string()
    .min(1, '请填写密码'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  username: z
    .string()
    .min(2, '用户名至少 2 个字符')
    .max(50, '用户名最多 50 个字符'),
  email: z
    .string()
    .min(1, '请填写邮箱')
    .email('邮箱格式不正确'),
  password: z
    .string()
    .min(8, '密码至少 8 位'),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const submissionSchema = z.object({
  title: z
    .string()
    .min(1, '请填写资源标题'),
  url: z
    .string()
    .min(1, '请填写访问链接')
    .url('请输入有效的 URL'),
  reason: z
    .string()
    .min(1, '请填写推荐理由'),
  tags: z
    .string()
    .optional(),
});

export type SubmissionFormValues = z.infer<typeof submissionSchema>;
