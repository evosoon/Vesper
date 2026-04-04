import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '关于我们',
  description: '了解 Vesper 的定位、愿景与社区准则。',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-10 pb-20 max-[900px]:px-4">
      <h1 className="mb-2 text-2xl font-extrabold tracking-tight text-text-1">关于我们</h1>
      <p className="mb-10 text-sm text-text-3">Vesper · AI 资源共享社区</p>

      <div className="space-y-8 text-[15px] leading-[1.75] text-text-2">
        <section>
          <h2 className="mb-3 text-base font-bold text-text-1">我们是谁</h2>
          <p>
            Vesper 面向 AI 与开发者社区，致力于整理、发现与分享优质工具、开源项目、教程与论文等资源。我们相信好的信息应当被更容易地找到、比较与沉淀，而不是散落在各个平台与收藏夹里。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-text-1">产品愿景</h2>
          <p>
            我们希望 Vesper 成为你在 AI 工程与学习路上的导航站：用清晰的分类与排序帮你快速定位内容，用社区投票与编辑推荐反映真实口碑，并用站内助手回答与资源相关的问题，辅助你做对比与总结。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-text-1">社区与内容</h2>
          <p>
            站内资源由团队与社区成员共同维护。登录用户可以推荐你认为值得被看见的项目或文章，提交后将会进入审核流程。我们鼓励真实、可访问的链接与简明的推荐理由，也尊重原创与版权；重复、广告或低质内容可能无法通过审核。
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-base font-bold text-text-1">联系我们</h2>
          <p>
            Vesper 仍在持续迭代中。若你对产品功能、内容质量或合作有意向，欢迎通过站内渠道或未来公布的官方联系方式与我们沟通。感谢每一位参与共建的同学。
          </p>
        </section>
      </div>

      <p className="mt-12 text-sm text-text-4">
        <Link href="/" className="font-medium text-accent no-underline hover:underline">
          ← 返回首页
        </Link>
      </p>
    </div>
  );
}
