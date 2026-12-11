// src/components/Experiences.js
"use client";
import React, { useEffect, useRef } from "react";
import styles from "../styles/Experiences.module.css";

const experiences = [
    {
    title: "Officer Development Program (ODP)",
    company: "PT Bank Mandiri Taspen",
    date: "December 2026 - Present",
    description: [
      "Exploring the world of banking through the ODP journey.",
      "Not saying goodbye to cybersecurity, just taking the scenic route.",
      "Keeping my fingers crossed for a future in Cyber Security :') ...",
    ],
    image: "/logomantap.png",
  },
    {
    title: "Security Operations Center Analyst",
    company: "PT Teknologi Integrasi Informatika (Temika Cyber)",
    date: "August 2026 - November 2026",
    description: [
      "Monitor and analyze security events and alerts within SOC operations using platforms including CrowdStrike Falcon Next-Gen SIEM, Wazuh, other security monitoring tools.",
      "Analyze and correlate security telemetry from multiple sources, including firewalls, EDR/XDR platforms, and other security sensors, to identify potential threats and suspicious activities.",
      "Perform initial alert triage and investigation, including validating alerts, identifying false positives, and assessing the severity and potential impact of security events.",
      "Investigate security incidents and suspicious activities by analyzing event context, timelines, indicators, and related telemetry to support incident response and escalation.",
      "Document and manage security incidents through DFIR-IRIS, maintaining investigation context and relevant findings for further analysis and response.",
    ],
    image: "/temika.png",
  },
  {
    title: "IT Endpoint Security (CISO)",
    company: "PT. Logistik Teknologi Indonesia (INTEGRA) by Lintas Teknologi Group",
    date: "September 2025 - August 2026",
    description: [
      "Managed Services for PT Bank Negara Indonesia (Persero), Tbk.",
      "Implemented and maintained enterprise security solutions including EDR (CrowdStrike, Cortex XDR, Trellix), DLP (Trellix, Forcepoint), and NAC (Aruba ClearPass) across Windows, macOS, and Linux environments.",
      "Performed endpoint and server hardening, applying security policies and best practices to strengthen system defenses against threats.",
      "Supported secure connectivity for employees and branch offices by managing network access control and site binding, ensuring endpoints comply with internal banking security standards.",
      "Conducted on-site troubleshooting and remediation for endpoint security issues, coordinating with business units to restore secure access and minimize downtime.",
    ],
    image: "/mix.png",
  },
  {
    title: "Technical Consultant (Presales)",
    company: "PT. Virtus Technology Indonesia by CTI Group",
    date: "June 2025 - August 2025",
    description: [
      "Supported pre-sales activities for Palo Alto Networks security solutions.",
      "Assisted with technical presentations, solution demonstrations, and customer requirements.",
      "Gained exposure to enterprise cybersecurity solutions and their use cases.",
    ],
    image: "/virtus.png",
  },
  /*{
    title: "Head of Research Group",
    company: "Hardware and Embedded System Laboratory",
    date: "November 2023 - March 2025",
    description: [
      "Collaborated with a team to create an IoT-based automatic watering device, which operates based on soil and air humidity levels.",
      "Gained hands-on experience with IoT modules such as Arduino, ESP32, various sensors, and other related technologies.",
      "Served as a 'mentor' for junior students, offering guidance and insights for innovation competitions and projects in hardware and embedded systems.",
    ],
    image: "/hes.jpg",
  },*/
  {
    title: "Security Operations Center Analyst (Intern)",
    company: "PT. Sigma Cipta Caraka (Telkomsigma) by Telkom Indonesia",
    date: "June 2024 - September 2024",
    description: [
      "Monitored network traffic and security events for multiple multinational companies to identify unusual activity and potential threats.",
      "Detected network anomalies and potential attacks, creating incident reports and communicating findings to clients.",
      "Utilized cybersecurity tools such as SIEM Qradar, Cybereason, Group-IB Threat Hunting Framework (THF), and Stellar to enhance monitoring, threat detection, and incident response processes.",
      "Built attack flow diagrams to show where attacks started, how they moved, and what they targeted, giving clients a better understanding of security risks.",
      "Supported L1 analyst activities and shift-based SOC operations.",
    ],
    image: "/telkomsigma.jpg",
  },
  {
    title: "Machine Learning Cohort (Bootcamp)",
    company: "Bangkit Academy led by Google, Tokopedia, Gojek, & Traveloka",
    date: "February 2024 - June 2024",
    description: [
      "Engaged in weekly consultations and completed various learning modules including Growth Mindset, Time and Energy Management, Critical Thinking, Project Management, and Professional Branding.",
      "Learned foundational and advanced machine learning concepts through hands-on modules such as Collecting Data with Python, Deep Dive into Data Analysis, Machine Learning Fundamentals, Unsupervised Learning, and Advanced Deep Learning with TensorFlow.",
      "Gained experience in deploying machine learning models through real-world application sessions like TensorFlow Deployment with TF.js, TF Lite, and TF Serving.",
      "Developed and led AI model development for Sereluna, a mobile application designed for mental health detection. Utilizing natural language processing (NLP), the model analyzes user diary entries and generates output labels to identify potential mental health conditions, overseeing model design and integration to ensure optimal performance in the app.",
    ],
    image: "/bangkit.jpg",
  },/*
  {
    title: "Practicum Assistant of Data Structure",
    company: "Informatics Laboratory Telkom University",
    date: "September 2023 - January 2024",
    description: [
      "Planned, organized, and facilitated teaching sessions focusing on data structure concepts to enhance understanding and engagement among students.",
      "Taught key data structures including single linked lists, double linked lists, multiple linked lists, trees, and graphs.",
      "Assisted in managing a practicum course for 80-90 students, ensuring effective communication and support for each student's learning experience.",
    ],
    image: "/iflab.jpg",
  },*//*
  {
    title: "Study Group",
    company: "Forensic And Security Laboratory",
    date: "March 2023 - December 2023",
    description: [
      "Engaged in discussions on forensic and security principles.",
      "Gained foundational skills in Linux (Ubuntu), network security, and web hacking techniques",
      "Actively participated in Capture the Flag (CTF) challenges, enhancing problem-solving skills and applying knowledge in practical cybersecurity scenarios.",
    ],
    image: "/forestylab.jpg",
  },*/
];

const Experiences = () => {
  const cardRefs = useRef([]); // Gunakan array ref untuk setiap card

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.scrollFadeIn);
            observer.unobserve(entry.target); // Hentikan pengamatan setelah animasi
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="experiences" className={styles.experiences}>
      <div className={styles.bubble1}></div>
      <div className={styles.bubble2}></div>
      <div className={styles.bubble3}></div>
      <div className={styles.bubble4}></div>
      <div className={styles.bubble5}></div>

      <h2 className={styles.title}>Professional Experiences</h2>
      <div className={styles.timeline}>
        {experiences.map((exp, index) => (
          <div
            key={index}
            className={`${styles.card} ${styles.hidden}`} // Tambahkan kelas hidden awalnya
            ref={(el) => (cardRefs.current[index] = el)}
          >
            <div className={styles.header}>
              <h3 className={styles.jobTitle}>{exp.title}</h3>
              <img src={exp.image} alt={exp.title} className={styles.image} />
            </div>
            <p className={styles.company}>{exp.company}</p>
            <p className={styles.date}>
              <span className={styles.calendarIcon}>📅</span> {exp.date}
            </p>
            <ul className={styles.description}>
              {exp.description.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experiences;
