import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";

/* PAGE TRANSITION */
const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

/* ABOUT PAGE */
function About() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={{ duration: 0.6 }} className="p-10 max-w-4xl mx-auto">
      <h2 className="text-4xl text-blue-700 font-bold mb-6">عن مشروع Restart</h2>
      <p className="text-gray-700 text-lg leading-8 mb-4">
        Restart هو مشروع رقمي مخصص لدعم الصحة النفسية للشباب من خلال تقديم أدوات بسيطة تساعد على تنظيم الحياة وتقليل الضغط والتوتر.
      </p>
      <p className="text-gray-700 text-lg leading-8 mb-4">
        يقدم المشروع تحديات يومية، مفكرة شخصية، صفحات تقييم، وتجربة استخدام هادئة وألوان مريحة للعين لضمان إحساس بالأمان والطمأنينة.
      </p>
      <p className="text-gray-700 text-lg leading-8 mb-4">
        الشعار الخاص بالمشروع هو: <strong>Restart your Mind – خطوة صغيرة تفرق</strong>، وهو يعبر عن الفكرة الأساسية وراء التصميم والرحلة التي يقدمها المشروع.
      </p>
    </motion.div>
  );
}

/* HOME PAGE */
function Home() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={{ duration: 0.6 }}>
      <section className="h-screen flex items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          <h2 className="text-6xl font-bold text-blue-800 mb-6 leading-snug">Restart – ابدأ من جديد</h2>
          <p className="text-xl text-gray-600 mb-8">
            اهدّي.. رتّبي.. وابدئي من أول وجديد. كل يوم خطوة صغيرة.
          </p>
          <Link to="/dashboard"><Button className="px-10 py-6 text-lg rounded-2xl shadow-lg">ابدأ الآن</Button></Link>
        </div>
      </section>
    </motion.div>
  );
}

/* DASHBOARD */
function Dashboard() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={{ duration: 0.6 }} className="p-10">
      <h2 className="text-4xl text-blue-700 font-bold mb-8">لوحة التحكم</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Link to="/challenges">
          <Card className="rounded-3xl shadow-xl hover:scale-105 transition p-6 bg-blue-50">
            <CardContent>
              <h3 className="text-2xl font-bold mb-2">التحديات اليومية</h3>
              <p className="text-gray-600">اختاري تحدي وابدئي التطور بالتدريج.</p>
            </CardContent>
          </Card>
        </Link>
        <Link to="/journal">
          <Card className="rounded-3xl shadow-xl hover:scale-105 transition p-6 bg-blue-50">
            <CardContent>
              <h3 className="text-2xl font-bold mb-2">المفكرة اليومية</h3>
              <p className="text-gray-600">سجّلي أفكارك ومشاعرك وتابعي تطورك.</p>
            </CardContent>
          </Card>
        </Link>
        <Link to="/progress">
          <Card className="rounded-3xl shadow-xl hover:scale-105 transition p-6 bg-blue-50">
            <CardContent>
              <h3 className="text-2xl font-bold mb-2">تقدمك</h3>
              <p className="text-gray-600">شوفي إنتي وصلتِ لفين.</p>
            </CardContent>
          </Card>
        </Link>
      </div>
    </motion.div>
  );
}

/* CHALLENGES PAGE */
function Challenges() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={{ duration: 0.6 }} className="p-10">
      <h2 className="text-4xl text-blue-700 font-bold mb-8">التحديات اليومية</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {["هدف صغير","يوم بلا مقارنة","10 دقايق هدوء","تنظيم مساحة العمل","ساعة بدون سوشيال"]
          .map((t, i) => (
            <Card key={i} className="rounded-3xl shadow-lg bg-white p-6 hover:shadow-2xl transition">
              <CardContent>
                <h3 className="text-2xl text-blue-700 font-semibold mb-3">{t}</h3>
                <p className="text-gray-600">
                  تحدي بسيط يساعدك تبني عادة جديدة بخطوات صغيرة.
                </p>
              </CardContent>
            </Card>
        ))}
      </div>
    </motion.div>
  );
}

/* JOURNAL PAGE */
function Journal() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={{ duration: 0.6 }} className="p-10 max-w-3xl mx-auto">
      <h2 className="text-4xl text-blue-700 font-bold mb-6">المفكرة اليومية</h2>
      <textarea className="w-full h-64 p-6 rounded-2xl shadow-lg border border-gray-200 focus:ring-4 focus:ring-blue-300 outline-none" placeholder="اكتبي كل اللي جواكي هنا..."></textarea>
      <Button className="mt-6 px-10 py-4 rounded-2xl text-lg">حفظ</Button>
    </motion.div>
  );
}

/* PROGRESS PAGE */
function Progress() {
  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants} transition={{ duration: 0.6 }} className="p-10 max-w-4xl mx-auto">
      <h2 className="text-4xl text-blue-700 font-bold mb-10">تقدمك</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="p-6 bg-white rounded-3xl shadow-lg text-center">
          <h3 className="text-3xl text-blue-700 font-bold mb-2">12</h3>
          <p className="text-gray-600">تحدي مكتمل</p>
        </Card>
        <Card className="p-6 bg-white rounded-3xl shadow-lg text-center">
          <h3 className="text-3xl text-blue-700 font-bold mb-2">7 أيام</h3>
          <p className="text-gray-600">استمرارية</p>
        </Card>
        <Card className="p-6 bg-white rounded-3xl shadow-lg text-center">
          <h3 className="text-3xl text-blue-700 font-bold mb-2">4</h3>
          <p className="text-gray-600">عادات جديدة</p>
        </Card>
      </div>
    </motion.div>
  );
}

/* MAIN APP WITH SMOOTH PAGE TRANSITION */
export default function RestartPrototype() {
  const location = useLocation();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#dff1ff] via-[#e6f7ff] to-[#ffffff] overflow-x-hidden pb-20">
      <nav className="w-full fixed top-0 left-0 backdrop-blur-xl bg-white/40 shadow-md z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-3xl font-bold text-blue-700">Restart</h1>
          <div className="hidden md:flex gap-6 text-blue-700">
            <Link to="/">الرئيسية</Link>
            <Link to="/dashboard">لوحة التحكم</Link>
            <Link to="/challenges">التحديات</Link>
            <Link to="/journal">المفكرة</Link>
            <Link to="/about">عن المشروع</Link>
          </div>
        </div>
      </nav>

      <div className="pt-24">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  );
}
