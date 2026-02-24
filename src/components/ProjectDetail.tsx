import React from 'react';
import { useTheme, useLanguage } from '../hooks/useContexts';
import { ArrowLeft, ArrowRight, ExternalLink, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProjectDetail = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage } = useLanguage();

  return (
    <div className="min-h-screen bg-[#0A0A0A] dark:bg-[#0A0A0A] bg-[#F9F9FB] text-[#DEDEDE] dark:text-[#DEDEDE] text-[#111111] transition-colors duration-500 font-sans dot-grid selection:bg-[#B8860B] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <div className="flex justify-between items-center h-24">
            <Link to="/" className="flex items-center gap-4 cursor-pointer group">
              <div className="w-10 h-10 flex items-center justify-center border border-[#B8860B] rounded-sm text-[#B8860B] font-bold text-xl tracking-tighter group-hover:bg-[#B8860B] group-hover:text-white transition-colors duration-300">
                TK
              </div>
              <span className="font-bold text-lg tracking-[0.25em] uppercase text-current transition-colors duration-500">Trung Khải</span>
            </Link>
            
            <div className="hidden md:flex space-x-12 items-center">
              <Link to="/" className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 hover:text-[#B8860B] transition-colors">Trang Chủ</Link>
              <Link to="/#projects" className="text-xs uppercase tracking-widest text-[#B8860B] transition-colors">Dự Án</Link>
              <Link to="/#workflow" className="text-xs uppercase tracking-widest text-gray-500 dark:text-gray-400 hover:text-[#B8860B] transition-colors">Quy Trình</Link>
              <a href="mailto:hello@trungkhai.com" className="px-8 py-3 text-xs uppercase tracking-widest font-bold border border-[#B8860B] text-[#B8860B] hover:bg-[#B8860B] hover:text-black transition-all duration-300">
                Liên Hệ
              </a>
              
              <div className="flex items-center gap-4 text-[10px] font-bold border-l border-gray-200 dark:border-white/5 pl-8 transition-colors duration-500">
                <button 
                  onClick={toggleTheme}
                  className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/5 transition-colors duration-300 text-gray-500 dark:text-gray-400"
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
                <button 
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 hover:text-current transition-colors"
                >
                  <span className={language === 'en' ? 'text-[#B8860B]' : 'text-gray-500 dark:text-gray-400'}>EN</span>
                  <span className="text-gray-300">/</span>
                  <span className={language === 'vi' ? 'text-[#B8860B]' : 'text-gray-500 dark:text-gray-400'}>VI</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-12 lg:pt-52 lg:pb-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-[#1736F5]/5 to-transparent pointer-events-none"></div>
        <div className="absolute top-20 right-20 w-[300px] h-[300px] bg-[#1736F5] blur-[150px] opacity-15 rounded-full pointer-events-none z-0"></div>
        
        <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
          <div className="flex flex-col items-start max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#B8860B]/30 bg-[#B8860B]/5 text-[#B8860B] text-[10px] uppercase tracking-[0.2em] font-bold mb-8 mx-auto">
              Case Study 01
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 title-gradient leading-[1.1] transition-colors duration-500 serif-font">
              Hệ Thống Sáng Tạo<br/>Nội Dung Tự Động
            </h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-light transition-colors duration-500 max-w-2xl mx-auto">
              Giảm 75% thời gian sản xuất và vận hành đa kênh thông qua việc tích hợp AI Agents và quy trình tự động hóa khép kín.
            </p>
          </div>
          
          <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden border border-gray-200 dark:border-white/5 shadow-2xl bg-[#050505]">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/40 via-transparent to-transparent z-10"></div>
            <img 
              alt="AI Automation Dashboard Mockup" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDyLZH95BTS1bk9yKfGkLF__tm2eb1TnUunCzokw6tL5MghXMkPiLC_WTlGcDigRG-aJwyve9ER9AjBZU_pZ_wBRJrjPpsZFSWq6OvV_ZuwUeorTqiziAmchomhCfWRP93XWuXrqmoUr55TKzByRHShcRrgI7Br25Zl313nZUdP76CVqB7bRDBARiS52Qu-duw4bH99UF4Za9MX3hvHVuMfXp1F4U6weVWy6aSlPeRgvTGuALNSVryYckdllonTnCBWutXgexDmTw"
            />
          </div>
        </div>
      </section>

      {/* Project Details Grid */}
      <section className="py-10 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-3 font-bold">Khách Hàng</h5>
              <p className="text-sm font-semibold text-current">EduTech Global Inc.</p>
            </div>
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-3 font-bold">Thời Gian</h5>
              <p className="text-sm font-semibold text-current">3 Tuần (Tháng 5/2024)</p>
            </div>
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-3 font-bold">Công Nghệ</h5>
              <div className="flex flex-wrap gap-2">
                <span className="text-xs text-current opacity-70">n8n</span>
                <span className="text-xs text-current opacity-70">/</span>
                <span className="text-xs text-current opacity-70">OpenAI</span>
                <span className="text-xs text-current opacity-70">/</span>
                <span className="text-xs text-current opacity-70">Airtable</span>
              </div>
            </div>
            <div>
              <h5 className="text-[10px] uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400 mb-3 font-bold">Vai Trò</h5>
              <p className="text-sm font-semibold text-current">Architect & Lead Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge & Solution */}
      <section className="py-32 relative">
        <div className="max-w-3xl mx-auto px-8 lg:px-16">
          <div className="space-y-24">
            <div>
              <h2 className="text-sm uppercase tracking-[0.2em] text-[#B8860B] font-bold mb-6">Thách Thức</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-8 serif-font text-current">Điểm Nghẽn Trong Vận Hành Thủ Công</h3>
              <div className="prose prose-lg prose-invert text-gray-500 dark:text-gray-400 font-light leading-relaxed">
                <p className="mb-6">
                  EduTech Global đối mặt với áp lực phải duy trì sự hiện diện liên tục trên 5 nền tảng mạng xã hội khác nhau (Facebook, LinkedIn, Twitter, Instagram, Blog) để giữ chân học viên và thu hút khách hàng mới.
                </p>
                <p>
                  Quy trình cũ phụ thuộc hoàn toàn vào sức người: 3 nhân sự content phải dành trung bình 6 giờ mỗi ngày để nghiên cứu, viết nháp, chỉnh sửa ảnh và lên lịch đăng bài. Điều này dẫn đến sự kiệt sức của đội ngũ, chất lượng nội dung không đồng đều và chi phí vận hành ngày càng tăng cao nhưng hiệu quả chuyển đổi lại thấp.
                </p>
              </div>
            </div>
            
            <div>
              <h2 className="text-sm uppercase tracking-[0.2em] text-[#B8860B] font-bold mb-6">Giải Pháp</h2>
              <h3 className="text-3xl md:text-4xl font-bold mb-8 serif-font text-current">Kiến Trúc Tự Động Hóa</h3>
              <div className="prose prose-lg prose-invert text-gray-500 dark:text-gray-400 font-light leading-relaxed">
                <p className="mb-6">
                  Để giải quyết vấn đề cốt lõi, tôi đã thiết kế một hệ thống "nhà máy nội dung" vận hành tự động. Hệ thống này không thay thế con người, mà đóng vai trò như một trợ lý siêu năng lực.
                </p>
                <p className="mb-6">
                  <strong className="text-current font-medium">Kho Dữ Liệu Tập Trung:</strong> Sử dụng Airtable làm "bộ não" trung tâm lưu trữ ý tưởng, trạng thái bài viết và tài nguyên hình ảnh.
                </p>
                <p className="mb-6">
                  <strong className="text-current font-medium">AI Orchestration:</strong> Hệ thống Multi-Agent sử dụng GPT-4 để lên dàn ý và Claude 3 Opus để viết nội dung chi tiết. Prompt engineering chuyên sâu đảm bảo giọng văn (Tone of Voice) đồng nhất với thương hiệu.
                </p>
                <p>
                  <strong className="text-current font-medium">Phân Phối Đa Kênh:</strong> Kịch bản n8n tự động format bài viết theo chuẩn từng nền tảng và đẩy lên công cụ đặt lịch mà không cần thao tác thủ công.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 bg-white dark:bg-white/[0.02] border-y border-gray-200 dark:border-white/5 transition-colors duration-500">
        <div className="max-w-4xl mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.2em] text-[#B8860B] font-bold mb-4">Kết Quả</h2>
            <h3 className="text-3xl md:text-4xl font-bold serif-font text-current">Hiệu Suất Sau 4 Tuần</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="p-6">
              <span className="block text-4xl md:text-5xl font-bold text-[#1736F5] mb-2 font-mono">+300%</span>
              <span className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400">Tỷ lệ tương tác</span>
            </div>
            <div className="p-6 border-t md:border-t-0 md:border-l border-gray-200 dark:border-white/5">
              <span className="block text-4xl md:text-5xl font-bold text-[#1736F5] mb-2 font-mono">-60%</span>
              <span className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400">Chi phí nội dung</span>
            </div>
            <div className="p-6 border-t md:border-t-0 md:border-l border-gray-200 dark:border-white/5">
              <span className="block text-4xl md:text-5xl font-bold text-[#1736F5] mb-2 font-mono">35+</span>
              <span className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400">Bài viết / Tuần</span>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 bg-[#F9F9FB] dark:bg-[#0A0A0A] border-b border-gray-200 dark:border-white/5 transition-colors duration-500">
        <div className="max-w-4xl mx-auto px-8 lg:px-16 text-center">
          <span className="material-symbols-outlined text-[#B8860B] text-5xl mb-8 opacity-60 font-serif text-6xl">"</span>
          <blockquote className="text-2xl md:text-3xl font-light serif-font italic text-current mb-10 leading-relaxed">
            "Khải đã biến mớ hỗn độn trong quy trình content của chúng tôi thành một cỗ máy vận hành trơn tru. Giờ đây, team của tôi có thể tập trung vào chiến lược thay vì bị cuốn vào việc đăng bài thủ công."
          </blockquote>
          <div className="flex flex-col items-center justify-center">
            <cite className="not-italic font-bold text-current text-sm tracking-widest uppercase">Sarah Nguyễn</cite>
            <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-medium">CMO, EduTech Global</span>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-24 border-t border-gray-200 dark:border-white/5 bg-[#F9F9FB] dark:bg-[#0A0A0A] relative transition-colors duration-500">
        <div className="absolute right-0 top-0 translate-x-1/2 w-[300px] h-[300px] bg-[#1736F5] blur-[150px] opacity-10 rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-8 lg:px-16 relative z-10">
          <h2 className="text-[10px] uppercase tracking-[0.5em] text-[#1736F5] font-bold mb-12">Dự Án Liên Quan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a href="#" className="group block relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:border-[#1736F5]/40 hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all duration-500">
              <div className="flex flex-row h-full">
                <div className="w-1/3 min-w-[120px] md:min-w-[160px] relative overflow-hidden">
                  <img alt="Marketing Automation" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDyLZH95BTS1bk9yKfGkLF__tm2eb1TnUunCzokw6tL5MghXMkPiLC_WTlGcDigRG-aJwyve9ER9AjBZU_pZ_wBRJrjPpsZFSWq6OvV_ZuwUeorTqiziAmchomhCfWRP93XWuXrqmoUr55TKzByRHShcRrgI7Br25Zl313nZUdP76CVqB7bRDBARiS52Qu-duw4bH99UF4Za9MX3hvHVuMfXp1F4U6weVWy6aSlPeRgvTGuALNSVryYckdllonTnCBWutXgexDmTw"/>
                  <div className="absolute inset-0 bg-[#1736F5]/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#1736F5] font-bold bg-[#1736F5]/10 px-2 py-1 rounded">Marketing</span>
                    <ArrowRight className="text-gray-500 dark:text-gray-400 group-hover:text-[#1736F5] group-hover:translate-x-1 transition-all duration-300" size={18} />
                  </div>
                  <h3 className="text-xl font-bold text-current group-hover:text-[#1736F5] transition-colors duration-300 mb-2">Lead Gen Funnel</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-light line-clamp-2 group-hover:text-current transition-colors duration-300">Tối ưu hóa phễu chuyển đổi khách hàng tiềm năng tự động cho doanh nghiệp B2B.</p>
                </div>
              </div>
            </a>
            <a href="#" className="group block relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/5 bg-white dark:bg-white/[0.02] hover:border-[#1736F5]/40 hover:bg-gray-50 dark:hover:bg-white/[0.04] transition-all duration-500">
              <div className="flex flex-row h-full">
                <div className="w-1/3 min-w-[120px] md:min-w-[160px] relative overflow-hidden">
                  <img alt="CRM Integration" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0Z0cYWv38EvpgT_uPuC4RVeyKBCEaFN-6KMV9Imf_IWifYTTXMGAJBfNzcSmcbo0zsOnFRPfeA499eOISjhWilUiOjWqLOFG4zjaSUi0Pz7qSIU6RzVEoYOcPV2kmaYoN-xXSKB1eQ6-EclRLhTs0wuWPnguAIAXzk6ifZzGTGEFHnMUlLADS82Xd2p3nlodbOQKUaPJfU2Xgj2KNhwweEOpLEEDAPLICeKgMX0V27URUeYp7_Swewjz3hYHlB3ksIGkXQllsZwQ"/>
                  <div className="absolute inset-0 bg-[#1736F5]/10 group-hover:bg-transparent transition-colors duration-500"></div>
                </div>
                <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase tracking-wider text-[#1736F5] font-bold bg-[#1736F5]/10 px-2 py-1 rounded">Automation</span>
                    <ArrowRight className="text-gray-500 dark:text-gray-400 group-hover:text-[#1736F5] group-hover:translate-x-1 transition-all duration-300" size={18} />
                  </div>
                  <h3 className="text-xl font-bold text-current group-hover:text-[#1736F5] transition-colors duration-300 mb-2">Sync CRM System</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-light line-clamp-2 group-hover:text-current transition-colors duration-300">Đồng bộ dữ liệu thời gian thực giữa Salesforce và hệ thống kế toán nội bộ.</p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative overflow-hidden bg-[#0A0A0A]" id="contact">
        <div className="absolute inset-0 bg-[#0A0A0A] dot-grid z-0 opacity-80"></div>
        <div className="max-w-5xl mx-auto px-8 lg:px-16 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight serif-font text-white">
            Sẵn sàng cho một<br/>bước chuyển mình <span className="italic text-[#FFC709]">tương tự?</span>
          </h2>
          <p className="text-lg text-[#A0A0A0] mb-12 max-w-2xl mx-auto leading-relaxed font-normal tracking-wide">
            Đừng để đối thủ vượt qua chỉ vì họ biết cách tận dụng AI trước bạn. Hãy bắt đầu xây dựng hệ thống tự động hóa ngay hôm nay.
          </p>
          <div className="flex flex-col items-center gap-8">
            <a href="mailto:hello@trungkhai.com" className="px-12 py-5 bg-white text-black text-[12px] font-black uppercase tracking-[0.2em] hover:bg-gray-200 transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              ĐẶT LỊCH TƯ VẤN NGAY
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-200 dark:border-white/5 bg-[#F9F9FB] dark:bg-[#0A0A0A] transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0">
            <div className="flex items-center gap-4">
              <span className="font-bold tracking-[0.2em] uppercase text-sm text-current transition-colors duration-500">Trung Khải</span>
            </div>
            <div className="flex items-center gap-8">
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-current transition-colors">LinkedIn</a>
              <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-current transition-colors">Twitter</a>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-[10px] uppercase tracking-[0.1em] text-gray-500 dark:text-gray-400 font-medium transition-colors duration-500">
              <div className="flex gap-6">
                <a href="#" className="hover:text-current transition-colors">Chính sách bảo mật</a>
                <a href="#" className="hover:text-current transition-colors">Điều khoản dịch vụ</a>
              </div>
              <span>© 2026 Trung Khải</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProjectDetail;
