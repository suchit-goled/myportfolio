import React from "react";
import { Link } from "react-router-dom";
import { FaTrophy, FaBriefcase, FaGraduationCap, FaMicrochip, FaTimes } from "react-icons/fa";

export default function NotificationDropdown({ isOpen, onClose }) {
  if (!isOpen) return null;

  const notifications = [
    {
      id: "notif-digikit",
      icon: <FaBriefcase className="notif-icon blue" />,
      title: "Web Development Intern at DIGIKIT",
      time: "Oct 2026 – Present",
      text: "Building Next.js, TypeScript, NestJS, Go & Frappe applications on-site in Bengaluru.",
      link: "#full-story"
    },
    {
      id: "notif-1",
      icon: <FaTrophy className="notif-icon gold" />,
      title: "IEEE ICoICET 2026 Paper Accepted",
      time: "Research Update",
      text: "Research paper on AI-Powered Smart Bandage accepted for IEEE ICoICET 2026.",
      link: "/project/ai-smart-bandage"
    },
    {
      id: "notif-2",
      icon: <FaMicrochip className="notif-icon red" />,
      title: "Live Vercel Showcases Updated",
      time: "Projects",
      text: "Explore website glimpses & live links for Catalog Generator, Pharma CRM, and ElectroNova.",
      link: "/project/product-catalog"
    },
    {
      id: "notif-3",
      icon: <FaGraduationCap className="notif-icon purple" />,
      title: "ECE Graduate · Acharya Institute",
      time: "CGPA 7.9",
      text: "B.Tech in Electronics & Communication Engineering across Embedded, IoT & Software.",
      link: "#full-story"
    }
  ];

  return (
    <div className="notif-dropdown-menu" role="menu" aria-label="Recent notifications">
      <div className="notif-header">
        <h4 className="notif-heading">NOTIFICATIONS</h4>
        <button
          type="button"
          className="notif-close-btn"
          onClick={onClose}
          aria-label="Close notifications"
        >
          <FaTimes />
        </button>
      </div>

      <div className="notif-list">
        {notifications.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            className="notif-item"
            onClick={onClose}
          >
            <div className="notif-icon-col">{item.icon}</div>
            <div className="notif-content-col">
              <div className="notif-top">
                <span className="notif-title">{item.title}</span>
                <span className="notif-time">{item.time}</span>
              </div>
              <p className="notif-text">{item.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
