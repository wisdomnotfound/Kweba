"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main
      className="cave-page"
      onDoubleClick={(e) => {
        if (!(e.target as HTMLElement).closest(".folder-scene")) {
          setIsOpen(false);
        }
      }}
    >

      {/* ========================================
          FOLDER
      ======================================== */}

      <div
        className={`folder-scene ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen(true)}
      >

        {/* ========================================
            CLOSED FOLDER
        ======================================== */}

        <img
          src="/folder-closed.png"
          alt="Closed MyCave folder"
          className="folder-image closed-folder"
        />


        {/* ========================================
            OPEN FOLDER
        ======================================== */}

        <img
          src="/folder-open.png"
          alt="Open MyCave folder"
          className="folder-image open-folder"
        />


        {/* ========================================
            PINNED ITEMS
        ======================================== */}


        {/* ========================================
            MUSIC
        ======================================== */}

        <Link href="/music" className="music-link">

          <img
            src="/music.png"
            alt="Music"
            className="music-image"
          />

          <span className="music-label">
            Music
          </span>

        </Link>


        {/* ========================================
            DRAWING
        ======================================== */}

        <Link href="/drawing" className="drawing-link">

          <img
            src="/drawing.png"
            alt="Drawing"
            className="drawing-image"
          />

          <span className="drawing-label">
            Drawing
          </span>

        </Link>


        {/* ========================================
            WORKOUT
        ======================================== */}

        <Link href="/workout" className="workout-link">

          <img
            src="/workout.png"
            alt="Workout"
            className="workout-image"
          />

          <span className="workout-label">
            Workout
          </span>

        </Link>


        {/* ========================================
            CASH
        ======================================== */}

        <Link href="/cash" className="cash-link">

          <img
            src="/cash.png"
            alt="Cash"
            className="cash-image"
          />

          <span className="cash-label">
            Cash
          </span>

        </Link>


        {/* ========================================
            FAITH
        ======================================== */}

        <div className="faith-link">

          <img
            src="/faith.png"
            alt="Faith"
            className="faith-image"
          />

          <span className="faith-label">
            Faith
          </span>

        </div>


        {/* ========================================
            ADMIN
        ======================================== */}

        <div className="admin-link">

          <img
            src="/admin.png"
            alt="Admin"
            className="admin-image"
          />

          <span className="admin-label">
            Admin
          </span>

        </div>


      </div>

    </main>
  );
}