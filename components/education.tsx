"use client"

import { motion } from "framer-motion"
import LiquidGlass, { panelGlass } from "@/components/liquid-glass"
import { Award } from "lucide-react"

interface EducationItem {
  type: string
  degree: string
  school: string
  period: string
}

interface AchievementItem {
  title: string
  issuer: string
  description: string
}

const education: EducationItem[] = [
  {
    type: "Academic Degree",
    degree: "Bachelor of Computer Science",
    school: "Faculty of Science, Royal University of Phnom Penh (RUPP)",
    period: "2022 – 2026 (Year 4)",
  },
  {
    type: "Scholarship Program",
    degree: "Samsung Python Program",
    school: "Royal University of Phnom Penh (RUPP)",
    period: "2024 – 2025",
  },
  {
    type: "Secondary Education",
    degree: "High School Diploma",
    school: "Phnom Srouch High School",
    period: "2016 – 2022",
  },
]

const achievements: AchievementItem[] = [
  {
    title: "Python Programming Scholarship",
    issuer: "Royal University of Phnom Penh (RUPP)",
    description: "Selected for scholarship-funded intensive Python programming course.",
  },
  {
    title: "Cambodian National Exam (Bac II)",
    issuer: "Ministry of Education, Youth and Sport",
    description: "Successfully graduated and passed the national high school baccalaureate exam.",
  },
]

export default function Education() {
  return (
    <section id="education" className="scroll-mt-20 sm:scroll-mt-24 py-8 sm:py-10 lg:py-12 px-6 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Credentials
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Education & Training
          </h2>
          <p className="text-sm text-muted-foreground">
            Academic background, specialized training programs, and recognitions.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 },
            },
          }}
          className="space-y-4"
        >
          {education.map((item) => (
            <LiquidGlass
              as={motion.div}
              {...panelGlass}
              key={item.degree}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                },
              }}
              className="liquid-glass-lift p-6 sm:p-7 rounded-3xl grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 sm:gap-8 items-start"
            >
              <div className="space-y-1">
                <span className="liquid-glass inline-block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground px-2.5 py-0.5 rounded-full">
                  {item.type}
                </span>
                <p className="text-xs text-muted-foreground">{item.period}</p>
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-foreground leading-snug">
                  {item.degree}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">{item.school}</p>
              </div>
            </LiquidGlass>
          ))}
        </motion.div>

        {/* Achievements & Honors */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Achievements & Honors
            </h3>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {achievements.map((item) => (
              <LiquidGlass
                as={motion.div}
                {...panelGlass}
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
                  },
                }}
                className="liquid-glass-lift group p-6 rounded-3xl space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="liquid-glass flex h-9 w-9 items-center justify-center rounded-xl text-foreground">
                    <Award size={18} />
                  </div>
                  <h4 className="text-sm font-bold text-foreground leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs font-semibold text-muted-foreground">
                    {item.issuer}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </LiquidGlass>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

