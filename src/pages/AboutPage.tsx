import { ArrowLeft, ShieldCheck, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function AboutPage() {
  const navigate = useNavigate();

  useDocumentTitle('关于 LR');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <button type="button" onClick={() => navigate("/")} className="flex items-center gap-2 text-slate-600 dark:text-gray-400 hover:text-white mb-12 transition-colors group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 返回首页
      </button>
      <div className="flex items-center gap-6 mb-12">
        <div className="w-20 h-20 rounded-3xl bg-blue-600/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
          <User size={40} />
        </div>
        <div>
          <h1 className="text-5xl font-black text-slate-900 dark:text-white mb-2">关于 LR</h1>
          <p className="text-slate-600 dark:text-gray-400 text-lg">10年+小中大厂技术研发、系统集成交付及运维负责人经验 · 独立开发者 · AI交付研习社 创始人 · 分享 AI 工作方法、智能体应用与超级个体实践</p>
        </div>
      </div>

      <div className="space-y-8 text-slate-700 dark:text-gray-300 leading-relaxed">
        <div className="p-8 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">内容原则</h3>
          <div className="space-y-3">
            {[
              "高时效参数优先参考官方文档或公开原始来源，并标注整理日期",
              "案例重点拆解方法、前置条件与风险，不把个案包装成普遍结论",
              "作为个人记录平台，我更倾向于记录真实碰到的问题与解决方案",
              "不绑定单一工具，每个场景尽可能提供多平台方案",
              "不承诺收入，优先强调任务边界、成本意识和验证节奏",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <ShieldCheck size={18} className="text-emerald-600 dark:text-emerald-400 mt-1 shrink-0" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-3xl">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">联系方式</h3>
          <div className="space-y-2">
            <p>公众号：AI交付研习社（获取最新实战案例与内容更新）</p>
            <p>个人微信号：sunnyAfterRain26（添加请备注，拉你进实战社群）</p>
          </div>
          <p className="mt-4">如果你有好的案例、工具推荐或内容建议，欢迎通过上述方式联系我。</p>
        </div>
      </div>
    </motion.div>
  );
}
