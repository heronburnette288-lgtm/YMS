import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Dna, 
  Microscope, 
  TestTube2, 
  Activity, 
  Menu, 
  X, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Globe2,
  FlaskConical,
  Database,
  Cpu,
  ChevronRight
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
            <Dna className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide text-slate-900">亿目思<span className="text-blue-600">科技</span></span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {['产品系列', '核心技术', '解决方案', '关于我们'].map((item) => (
            <a key={item} href={`#${item}`} className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">登录</button>
          <button className="px-5 py-2 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium transition-all shadow-sm glow-effect">
            索取样品
          </button>
        </div>

        <button className="md:hidden text-slate-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full glass-panel border-t border-slate-200 py-4 px-6 flex flex-col gap-4 md:hidden shadow-lg"
        >
          {['产品系列', '核心技术', '解决方案', '关于我们'].map((item) => (
            <a key={item} href={`#${item}`} className="text-sm font-medium text-slate-600 hover:text-blue-600 py-2">
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 z-0" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[120px] mix-blend-multiply z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-300/20 rounded-full blur-[150px] mix-blend-multiply z-0" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-medium mb-6 shadow-sm">
            <Activity className="w-3 h-3" />
            <span>全新一代高保真 DNA 聚合酶现已上市</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-slate-900">
            赋能生命科学 <br />
            <span className="text-gradient">精准洞见未来</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-xl leading-relaxed">
            专注于高品质分子检测试剂与生物科研耗材，为全球顶级实验室提供极致纯度与稳定性的创新解决方案。
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2">
              探索产品系列 <ArrowRight className="w-4 h-4" />
            </button>
            <button className="px-8 py-4 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium transition-all shadow-sm">
              联系技术支持
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" /> ISO 13485 认证
            </div>
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-blue-600" /> 服务全球 500+ 实验室
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square rounded-full border border-slate-200 flex items-center justify-center p-8 bg-white/50 shadow-xl backdrop-blur-sm">
            <div className="absolute inset-0 border border-cyan-400/30 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-8 border border-blue-400/30 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
            
            <img 
              src="https://images.unsplash.com/photo-1532187863486-abf9db04ceb5?auto=format&fit=crop&q=80&w=800" 
              alt="Laboratory" 
              className="w-full h-full object-cover rounded-full opacity-90"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-lg"
            >
              <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center">
                <TestTube2 className="w-5 h-5 text-cyan-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">纯度指标</div>
                <div className="text-lg font-bold text-slate-900">&gt; 99.9%</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-10 left-10 glass-panel p-4 rounded-2xl flex items-center gap-3 shadow-lg"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Activity className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">扩增效率</div>
                <div className="text-lg font-bold text-slate-900">100 ± 5%</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      title: "极致纯度与稳定性",
      desc: "采用独家多步纯化工艺，有效去除核酸酶与抑制剂，确保批次间差异 < 1%。"
    },
    {
      icon: <Zap className="w-6 h-6 text-cyan-600" />,
      title: "超强抗抑与极速扩增",
      desc: "特殊修饰的酶制剂，在复杂样本中依然保持极高活性，显著缩短检测时间。"
    },
    {
      icon: <Database className="w-6 h-6 text-blue-600" />,
      title: "前沿分子诊断适配",
      desc: "专为 NGS、ddPCR、CRISPR 诊断等高灵敏度、高通量平台深度优化。"
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyan-600" />,
      title: "自动化工作站兼容",
      desc: "提供适配主流自动化液体处理平台的预分装与大包装解决方案。"
    }
  ];

  return (
    <section id="核心技术" className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">重新定义试剂标准</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">从底层酶学改造到生产工艺革新，我们致力于消除实验中的每一个不确定性。</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-50 border border-slate-100 p-8 rounded-2xl hover:shadow-xl hover:bg-white transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const products = [
    {
      title: "核酸提取与纯化",
      desc: "基于纳米磁珠技术的高效提取方案，适用于血液、组织、拭子等多种复杂样本。",
      icon: <FlaskConical className="w-8 h-8" />,
      tags: ["病毒 DNA/RNA", "基因组 DNA", "质粒提取"]
    },
    {
      title: "PCR / qPCR 试剂",
      desc: "包含高保真聚合酶、热启动 Taq 酶及各类预混液，提供卓越的扩增特异性与灵敏度。",
      icon: <Activity className="w-8 h-8" />,
      tags: ["TaqMan 探针法", "SYBR Green 法", "多重 PCR"]
    },
    {
      title: "NGS 建库解决方案",
      desc: "覆盖 DNA/RNA 测序的高效建库试剂盒，极低偏好性，最大化保留样本信息。",
      icon: <Dna className="w-8 h-8" />,
      tags: ["WGS", "RNA-Seq", "靶向捕获"]
    },
    {
      title: "基因编辑与合成生物学",
      desc: "高纯度 Cas 蛋白家族、定制化 sgRNA 合成及体外转录 (IVT) 核心原料。",
      icon: <Microscope className="w-8 h-8" />,
      tags: ["Cas9/Cas12", "T7 RNA 聚合酶", "修饰核苷酸"]
    }
  ];

  return (
    <section id="产品系列" className="py-24 relative z-10 bg-slate-50/50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">核心产品矩阵</h2>
            <p className="text-slate-600 max-w-xl">覆盖分子生物学全流程的试剂解决方案，满足从基础研究到临床诊断的严苛需求。</p>
          </div>
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
            查看完整目录 <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white border border-slate-200 shadow-sm hover:shadow-lg p-8 md:p-10 rounded-3xl group relative overflow-hidden transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full blur-3xl -mr-20 -mt-20 transition-opacity group-hover:opacity-100 opacity-50 z-0" />
              
              <div className="relative z-10">
                <div className="text-blue-600 mb-6">{product.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{product.title}</h3>
                <p className="text-slate-600 mb-8 leading-relaxed">{product.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {product.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-xs text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white text-slate-400 transition-all">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stats = () => {
  return (
    <section className="py-24 relative z-10 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { value: "100+", label: "核心专利技术" },
            { value: "500+", label: "全球合作实验室" },
            { value: "99.9%", label: "试剂纯度标准" },
            { value: "24/7", label: "专业技术支持" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-blue-600 mb-2">{stat.value}</div>
              <div className="text-sm text-slate-500 uppercase tracking-wider font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section className="py-32 relative z-10 overflow-hidden bg-slate-50">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/80" />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">准备好升级您的实验流程了吗？</h2>
        <p className="text-xl text-slate-600 mb-10">立即申请免费试用装，体验新一代分子试剂带来的卓越性能。</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="px-8 py-4 rounded-full bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-lg hover:shadow-blue-600/30 transition-all">
            申请免费试用
          </button>
          <button className="px-8 py-4 rounded-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium transition-all shadow-sm">
            下载产品目录
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white py-12 border-t border-slate-200 relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Dna className="w-6 h-6 text-blue-600" />
            <span className="font-display font-bold text-lg tracking-wide text-slate-900">亿目思<span className="text-blue-600">科技</span></span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">
            致力于为生命科学研究与分子诊断提供最高品质的试剂原料与创新解决方案。
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-4 text-slate-900">产品</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><a href="#" className="hover:text-blue-600 transition-colors">核酸提取</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">PCR/qPCR</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">NGS 建库</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">基因编辑</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-slate-900">支持</h4>
          <ul className="space-y-2 text-sm text-slate-500">
            <li><a href="#" className="hover:text-blue-600 transition-colors">技术文档</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">常见问题</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">COA 下载</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors">联系我们</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-slate-900">订阅资讯</h4>
          <p className="text-xs text-slate-500 mb-4">获取最新产品发布与行业前沿技术动态。</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="您的邮箱地址" 
              className="bg-slate-50 border border-slate-200 rounded-l-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              订阅
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <p>© 2026 亿目思科技 (Yimusi Technology). All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-700">隐私政策</a>
          <a href="#" className="hover:text-slate-700">服务条款</a>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
