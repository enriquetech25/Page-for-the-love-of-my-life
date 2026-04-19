"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const photos = [
  "received_956628478232340.jpeg",
  "20250910_091628.jpg",
  "20250831_174941.jpg",
  "20250831_000325.jpg",
  "20250830_163458.jpg",
  "20250830_155017.jpg",
  "20250830_135904.jpg",
  "20250823_223210.jpg",
  "20250817_144206.jpg",
  "20260204_151918.jpg",
  "20260204_151925.jpg",
  "20260213_111957.jpg",
  "20260213_114857.jpg",
  "20260213_120219(0).jpg",
  "20260213_120228.jpg",
  "20260217_172834.jpg",
];

const FloatingElement = ({ children, delay = 0, duration = 3 }: { children: React.ReactNode; delay?: number; duration?: number }) => (
  <motion.div
    animate={{
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    {children}
  </motion.div>
);

const HeartFloat = ({ delay, left }: { delay: number; left: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 100 }}
    animate={{ opacity: [0, 1, 0], y: -100 }}
    transition={{ duration: 4, delay, repeat: Infinity }}
    style={{ position: "absolute", [left ? "left" : "right"]: "10%" }}
  >
    <span style={{ fontSize: "2rem" }}>💕</span>
  </motion.div>
);

const StorySection = ({ 
  chapter, 
  emoji, 
  title, 
  story, 
  delay = 0 
}: { 
  chapter: number; 
  emoji: string; 
  title: string; 
  story: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: chapter % 2 === 0 ? 50 : -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8 }}
    style={{
      background: "linear-gradient(135deg, rgba(30, 64, 175, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)",
      backdropFilter: "blur(10px)",
      borderRadius: "24px",
      padding: "40px 30px",
      marginBottom: "30px",
      border: "2px solid rgba(59, 130, 246, 0.2)",
      boxShadow: "0 10px 40px rgba(30, 64, 175, 0.15)",
    }}
  >
    <div style={{ display: "flex", alignItems: "center", gap: "15px", marginBottom: "20px" }}>
      <motion.span
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ fontSize: "2.5rem" }}
      >
        {emoji}
      </motion.span>
      <div>
        <span style={{ 
          background: "linear-gradient(90deg, #1e40af, #3b82f6)", 
          color: "white", 
          padding: "4px 12px", 
          borderRadius: "20px",
          fontSize: "0.8rem",
          fontWeight: "bold"
        }}>
          Chapter {chapter}
        </span>
        <h3 style={{ fontSize: "1.5rem", color: "#1e40af", marginTop: "5px", fontWeight: "bold" }}>
          {title}
        </h3>
      </div>
    </div>
    <p style={{ 
      fontSize: "1.1rem", 
      color: "#1e3a8a", 
      lineHeight: "1.8",
      fontStyle: "italic"
    }}>
      {story}
    </p>
  </motion.div>
);

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #fbcfe8 100%)", fontFamily: "system-ui, sans-serif" }}>
      {/* Floating hearts background */}
      <HeartFloat delay={0} left={true} />
      <HeartFloat delay={1} left={false} />
      <HeartFloat delay={2} left={true} />
      <HeartFloat delay={0.5} left={false} />
      <HeartFloat delay={1.5} left={true} />

      {/* Hero Section */}
      <section style={{ textAlign: "center", padding: "80px 20px", position: "relative" }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 1 }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: "4rem", marginBottom: "20px" }}
          >
            💖
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#be185d", marginBottom: "10px", fontWeight: "bold" }}
        >
          Happy 2 Months, Kathryn! 💕
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{ fontSize: "1.3rem", color: "#831843", maxWidth: "600px", margin: "0 auto" }}
        >
          Two months of endless joy, laughter, and love with my favorite person 🐱⚓
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{
            width: "200px",
            height: "4px",
            background: "linear-gradient(90deg, #f472b6, #ec4899, #f472b6)",
            margin: "30px auto",
            borderRadius: "2px",
          }}
        />
      </section>

      {/* Cat Corner Section */}
      <section style={{ 
        background: "rgba(255,255,255,0.7)", 
        backdropFilter: "blur(10px)",
        margin: "40px 20px",
        borderRadius: "24px",
        padding: "60px 40px",
        maxWidth: "900px",
        marginLeft: "auto",
        marginRight: "auto",
        boxShadow: "0 10px 40px rgba(236, 72, 153, 0.1)"
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <FloatingElement>
              <span style={{ fontSize: "3rem", display: "block", marginBottom: "10px" }}>🐱</span>
            </FloatingElement>
            <h2 style={{ fontSize: "2rem", color: "#9d174d", marginBottom: "10px" }}>Kathryn's Cat Corner</h2>
            <p style={{ color: "#831843" }}>Because cats are as adorable as you are 💕</p>
          </div>

          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
            gap: "20px",
            maxWidth: "700px",
            margin: "0 auto"
          }}>
            {[
              { emoji: "😺", label: "Happy Kitty" },
              { emoji: "😸", label: "Joyful Cat" },
              { emoji: "😻", label: "Love Cat" },
              { emoji: "😽", label: "Kiss Cat" },
              { emoji: "😺", label: "Pretty Cat" },
              { emoji: "😼", label: "Smug Cat" },
            ].map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                style={{
                  background: "linear-gradient(135deg, #fdf4ff 0%, #fce7f3 100%)",
                  borderRadius: "16px",
                  padding: "30px 20px",
                  textAlign: "center",
                  boxShadow: "0 4px 20px rgba(236, 72, 153, 0.15)",
                }}
              >
                <span style={{ fontSize: "3.5rem", display: "block" }}>{cat.emoji}</span>
                <p style={{ marginTop: "10px", color: "#9d174d", fontWeight: "500" }}>{cat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* One Piece Story Section */}
      <section style={{ 
        margin: "40px 20px",
        padding: "60px 40px",
        maxWidth: "800px",
        marginLeft: "auto",
        marginRight: "auto",
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div style={{ textAlign: "center", marginBottom: "50px" }}>
            <FloatingElement delay={0.5}>
              <span style={{ fontSize: "4rem", display: "block", marginBottom: "10px" }}>⚓</span>
            </FloatingElement>
            <h2 style={{ fontSize: "2.5rem", color: "#1e40af", marginBottom: "10px", fontWeight: "bold" }}>
              Our One Piece Adventure
            </h2>
            <p style={{ color: "#1e3a8a", fontSize: "1.2rem" }}>
              A tale of two pirates on the Grand Line of love 🏴‍☠️
            </p>
            <div style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              marginTop: "20px"
            }}>
              <span style={{ fontSize: "2rem" }}>🗡️</span>
              <span style={{ fontSize: "2rem" }}>⚔️</span>
              <span style={{ fontSize: "2rem" }}>💎</span>
            </div>
          </div>

          <StorySection
            chapter={1}
            emoji="⚓"
            title="The Meeting"
            story="Two wandering pirates crossed paths on the vast Grand Line. I was the lone swordsman sailing with no destination, searching for a worthy opponent. Then I met you - my compass suddenly pointed in only one direction. You weren't just another crew passing by... you were someone who made me want to stay."
            delay={0.1}
          />

          <StorySection
            chapter={2}
            emoji="🗺️"
            title="The Bond Grows"
            story="Day by day, our ship grew closer. What started as casual sailing together became something more. Every storm we faced together made our bond stronger. You learned to read my silences, and I learned that your laugh was the greatest treasure on any island. The Grand Line had never felt this warm."
            delay={0.2}
          />

          <StorySection
            chapter={3}
            emoji="💫"
            title="The Realization"
            story="It hit me like a thunderbolt from Big Mom's territory - when did simply having you nearby become my greatest strength? I realized I wasn't just sailing with you anymore... I was sailing FOR you. You became my anchor in the stormy seas, my home in this endless ocean."
            delay={0.3}
          />

          <StorySection
            chapter={4}
            emoji="🍝"
            title="First Date"
            story="Our first proper outing was like Sanji's cooking - simple but absolutely perfect. Every moment felt like finding a rare Haki manifestation. I couldn't stop smiling like an idiot. That day, I knew - this girl is more precious than any Devil Fruit power."
            delay={0.4}
          />

          <StorySection
            chapter={5}
            emoji="⛈️"
            title="The Storm"
            story="Even the strongest crews face tempests. We had our first real argument - harsh words exchanged like clashing blades. But unlike battles where there's a winner, this was different. We both lost something that day... until we realized: winning isn't about being right, it's about being together."
            delay={0.5}
          />

          <StorySection
            chapter={6}
            emoji="🤝"
            title="The Promise"
            story="I looked you in the eyes and made a vow - the kind of promise a crewmate makes to their captain. 'I won't abandon you. Not ever. You're my nakama, my partner, my everything.' In this world of uncertainty, you're the one thing I'm sure about."
            delay={0.6}
          />

          <StorySection
            chapter={7}
            emoji="💎"
            title="Our Treasure"
            story="They say the One Piece is the ultimate treasure - something everyone searches for but few find. After two months sailing together, I finally understand. The treasure was never gold or silver. It was YOU all along. You're my One Piece, Kathryn. My dream. My destiny. My love. 💖"
            delay={0.7}
          />
        </motion.div>
      </section>

      {/* Love Letter Section */}
      <section style={{ 
        textAlign: "center", 
        padding: "60px 20px",
        maxWidth: "700px",
        margin: "0 auto"
      }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            background: "linear-gradient(135deg, #fff1f2 0%, #fce7f3 50%, #fdf2f8 100%)",
            borderRadius: "24px",
            padding: "50px 30px",
            boxShadow: "0 10px 40px rgba(219, 39, 119, 0.15)",
          }}
        >
          <span style={{ fontSize: "3rem" }}>💌</span>
          <h2 style={{ fontSize: "1.8rem", color: "#be185d", margin: "20px 0" }}>A Note for You</h2>
          <div style={{ 
            fontSize: "1.1rem", 
            color: "#831843", 
            lineHeight: "1.8",
            fontStyle: "italic"
          }}>
            <p>Dear Kathryn,</p>
            <p style={{ marginTop: "15px" }}>
              I love you with all my heart and my soul, my pretty princess with beautiful eyes. I miss you so much, babe!
            </p>
            <p style={{ marginTop: "15px" }}>
              These past 2 months with you have been the best of my life. 
              Every day with you feels like a new adventure, just like sailing the Grand Line!
            </p>
            <p style={{ marginTop: "15px" }}>
              You make me smile like a kitty getting chin scratches, 
              and my heart beats faster than Luffy chasing the One Piece. 🏴‍☠️
            </p>
            <p style={{ marginTop: "15px" }}>
              Here&apos;s to many more months of love, laughter, and cuddles together. 
              You&apos;re my treasure - my One Piece! 💖
            </p>
            <p style={{ marginTop: "20px", fontWeight: "bold" }}>Happy 2 Months, My Love!</p>
            <p>~ Your Zoro 💕</p>
          </div>
        </motion.div>
      </section>

      {/* Memory Gallery with real photos */}
      <section style={{ 
        textAlign: "center", 
        padding: "40px 20px 80px",
        maxWidth: "900px",
        margin: "0 auto"
      }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span style={{ fontSize: "3rem", display: "block", marginBottom: "15px" }}>📸</span>
          <h2 style={{ fontSize: "1.8rem", color: "#9d174d", marginBottom: "10px" }}>Our Memories</h2>
          <p style={{ color: "#831843", marginBottom: "30px" }}>Every photo is a treasure from our journey 💕</p>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
            gap: "15px",
          }}>
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                style={{
                  aspectRatio: "1",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 4px 20px rgba(236, 72, 153, 0.2)",
                  position: "relative",
                }}
              >
                <Image
                  src={`/KandMe/${photo}`}
                  alt={`Memory ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ 
        textAlign: "center", 
        padding: "30px", 
        background: "rgba(255,255,255,0.5)",
        color: "#831843"
      }}>
        <p>Made with 💕 for Kathryn | 2 Months & Counting ❤️</p>
        <p style={{ fontSize: "0.9rem", marginTop: "10px" }}>⚓ Zoro & Kathryn - Sailors of Love 🏴‍☠️</p>
      </footer>
    </div>
  );
}