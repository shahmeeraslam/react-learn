const cardData = Array.from({ length: 10 }, (_, i) => ({
  status:
    i % 3 === 0
      ? "Available"
      : i % 3 === 1
      ? "Busy"
      : "Open to Work",

  pay: `$${30 + (i % 4) * 10} / hr`,

  img: `https://randomuser.me/api/portraits/${i % 2 === 0 ? "men" : "women"}/${i}.jpg`,

  name:
    i % 2 === 0
      ? `John Smith ${i + 1}`
      : `Ayesha Khan ${i + 1}`,

  title:
    i % 3 === 0
      ? "Frontend Developer"
      : i % 3 === 1
      ? "UI/UX Designer"
      : "Web Developer",

  theme:
    i % 3 === 0
      ? "React • GSAP • Tailwind"
      : i % 3 === 1
      ? "Figma • UX Research"
      : "HTML • CSS • JavaScript",

  s1: "HTML",
  s2: "CSS",
  s3: i % 2 === 0 ? "JavaScript" : "Bootstrap",
  s4: i % 2 === 0 ? "React" : "Git",

  description:
    "Experienced professional with strong skills in modern web technologies, responsive layouts, and clean UI design."
}));

export default cardData;
