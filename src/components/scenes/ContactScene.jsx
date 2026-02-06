import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, Html } from "@react-three/drei";
import emailjs from "@emailjs/browser";

export default function ContactScene({ isMobile }) {
  const { scene } = useGLTF("./planet/scene.gltf");
  const planetRef = useRef();
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  useFrame((state) => {
    if (planetRef.current) {
      planetRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_2m45sf2",
        "template_syyv6k5",
        {
          from_name: form.name,
          to_name: "Henry",
          from_email: form.email,
          to_email: "henry.zhongsan@binus.ac.id",
          message: form.message,
        },
        "wPUvG0ilYuqRKSmVW"
      )
      .then(() => {
        setLoading(false);
        alert("Thank you! I will get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <group position={[0, 0, -110]}>
      <group ref={planetRef} position={isMobile ? [0, -4, -3] : [6, 0, 0]}>
        <primitive object={scene} scale={isMobile ? 1.5 : 2.5} />
      </group>

      <pointLight position={[6, 3, 3]} intensity={2} color="#00d4ff" distance={20} />
      <pointLight position={[-3, 2, 0]} intensity={1} color="#ff3cac" distance={15} />

      <Html
        position={isMobile ? [0, 2, 0] : [-4, 2, 0]}
        center={isMobile}
        className="pointer-events-auto select-none"
        style={{ width: isMobile ? "320px" : "420px" }}
      >
        <div className="glass rounded-2xl p-8">
          <p className="text-sm tracking-[0.3em] uppercase text-cyan-400 mb-2">Get In Touch</p>
          <h2 className="text-3xl font-bold text-white mb-6">Contact</h2>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors"
            />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors"
            />
            <textarea
              rows={4}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400/50 transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          <div className="mt-6 flex justify-center gap-4">
            <a href="https://www.linkedin.com/in/henry-arthur-zhongsan-liu/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">LinkedIn</a>
            <a href="https://instagram.com/henryarthurr" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Instagram</a>
            <a href="https://github.com/HenryLooo" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">GitHub</a>
          </div>

          <p className="text-gray-600 text-xs text-center mt-6">&copy; 2026 Henry Liu</p>
        </div>
      </Html>
    </group>
  );
}
