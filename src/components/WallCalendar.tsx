"use client";

import React, { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addDays,
  isAfter,
  isBefore,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";

// ============================================================================
// 1. CONSTANTS & TYPES
// ============================================================================

const WEEK_DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
// Bulletproof URL (Winter hiking abstraction - very robust Unsplash node)
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1544365558-35aa4afcf11f?auto=format&fit=crop&q=80&w=2000";

type DateRange = { start: Date | null; end: Date | null };

// ============================================================================
// 2. CUSTOM HOOKS (Core Engine)
// ============================================================================

function useDateRange() {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const handleDateClick = (clickedDate: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
      return;
    }

    if (isBefore(clickedDate, startDate)) {
      setEndDate(startDate);
      setStartDate(clickedDate);
    } else {
      setEndDate(clickedDate);
    }
  };

  const getActiveRange = (): DateRange => {
    if (startDate && endDate) return { start: startDate, end: endDate };
    if (startDate && hoverDate && !endDate) {
      return isBefore(hoverDate, startDate)
        ? { start: hoverDate, end: startDate }
        : { start: startDate, end: hoverDate };
    }
    return { start: null, end: null };
  };

  return {
    handleDateClick,
    hoverDate,
    setHoverDate,
    activeRange: getActiveRange(),
    rawSelection: { startDate, endDate },
  };
}

function useNotesPersistence(storageKey = "calendar-notes") {
  const [notes, setNotes] = useState("");
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setNotes(saved);
  }, [storageKey]);

  const updateNotes = (newNotes: string) => {
    setNotes(newNotes);
    localStorage.setItem(storageKey, newNotes);
  };
  return { notes, updateNotes };
}

// ============================================================================
// 3. UI COMPONENTS (View layer - Clean, Isolated Rendering)
// ============================================================================

/** Tactile Metallic Coil Bindings */
const SpiralBindings = () => (
  <div 
    className="absolute -top-[1.125rem] left-0 right-0 z-40 px-6 sm:px-14 flex justify-between pointer-events-none" 
    aria-hidden="true"
  >
    {[...Array(17)].map((_, i) => (
      <div key={i} className="flex flex-col items-center z-40">
        {/* Metal Coils with ultra realistic 3D shadowing */}
        <div
          className="w-2.5 h-[34px] sm:w-[12px] rounded-full drop-shadow-[0px_4px_6px_rgba(0,0,0,0.5)] z-20 ring-1 ring-black/10 shadow-[inset_2px_0px_5px_rgba(255,255,255,0.7),inset_-2px_-4px_6px_rgba(0,0,0,0.6)]"
          style={{ background: "linear-gradient(90deg, #f1f5f9 0%, #94a3b8 40%, #cbd5e1 55%, #334155 85%, #f8fafc 100%)" }}
        />
        {/* Punch Hole effect underneath bounding */}
        <div className="absolute top-[22px] w-4 h-3 rounded-[50%] bg-[#f8fafc] border border-b-0 border-black/10 z-10 shadow-[inset_0px_2px_4px_rgba(0,0,0,0.5)]" />
      </div>
    ))}
  </div>
);

/** Stunning Fluid Angle Cut Out featuring 2 overlaid SVG shapes perfectly bounding the UI. */
const FluidShapeHeroLayer = () => (
  <svg 
    preserveAspectRatio="none" 
    viewBox="0 0 100 100" 
    className="absolute bottom-0 w-full h-32 md:h-40 pointer-events-none"
  >
    {/* Brilliant Blue Slope extending sharply upwards underneath */}
    <path d="M0,20 L35,50 L100,-10 L100,100 L0,100 Z" fill="#00A2EB" />
    
    {/* Page Bottom Background overlaying perfectly over to create layered band feeling */}
    <path d="M0,40 L40,70 L100,20 L100,100 L0,100 Z" fill="#FFFFFF" />
  </svg>
);

const HeaderHeroArea = ({ date, onPrev, onNext }: any) => (
  <header className="relative w-full h-[22rem] md:h-[26rem] bg-[#1a2f3f] overflow-hidden flex flex-col justify-start rounded-t-2xl z-10 isolate">
    {/* Safe absolute Background fill if network fails CDN img */}
    <img
      src={HERO_IMAGE_URL}
      alt="Atmospheric theme background"
      className="absolute inset-0 w-full h-full object-cover mix-blend-screen opacity-70 object-top hover:scale-[1.03] transition-transform duration-[2s]"
    />
    {/* Gentle dimming vignette purely on sides/top to make white Navigation/Font hyper visible! */}
    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-slate-950/20" />

    {/* Absolute Month & Title (Positions securely within slope boundary area via hard percent values based on previous SVG viewbox cut point calculations!) */}
    <div className="absolute right-8 md:right-16 bottom-[5.5rem] sm:bottom-[7.5rem] text-right text-white drop-shadow-md z-30 pointer-events-none">
      <h2 className="text-xl md:text-2xl tracking-[0.1em] font-light leading-none md:pr-1 opacity-90">{format(date, "yyyy")}</h2>
      <h1 className="text-[2.6rem] md:text-6xl font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-br from-white to-sky-100 py-1 drop-shadow-lg leading-tight mt-1">{format(date, "MMMM")}</h1>
    </div>

    <nav className="absolute top-6 left-6 flex gap-2 md:gap-4 z-40" aria-label="Month selection">
      <button onClick={onPrev} className="h-10 w-10 md:h-12 md:w-12 flex items-center justify-center bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white/90 border border-white/20 transition-all hover:scale-110 active:scale-95 shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:text-white" aria-label="Last month">
        <ChevronLeft size={22} className="mr-0.5 relative z-10 stroke-2" />
      </button>
      <button onClick={onNext} className="h-10 w-10 md:h-12 md:w-12 flex items-center justify-center bg-black/40 hover:bg-black/60 backdrop-blur-md rounded-full text-white/90 border border-white/20 transition-all hover:scale-110 active:scale-95 shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:text-white" aria-label="Next month">
        <ChevronRight size={22} className="ml-0.5 relative z-10 stroke-2" />
      </button>
    </nav>
    <FluidShapeHeroLayer />
  </header>
);

const MeticulousNotebookLines = ({ notes, onChange }: { notes: string, onChange: (v: string) => void }) => {
  const LINE_HEIGHT = 38; // Absolutely precise notebook px measurement height 

  return (
    <div className="w-full md:w-[35%] flex flex-col flex-shrink-0 pt-2 relative z-20">
      <h3 className="text-xs font-black uppercase text-gray-800 tracking-[0.15em] mb-4 drop-shadow-sm ml-1 select-none">
        General Notes
      </h3>
      {/* Functional Notebook textarea aligned entirely over drawn backgrounds mathematically matching */}
      <textarea
        value={notes}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Document route ideas, milestones..."
        spellCheck="false"
        className="w-full flex-1 border-0 ring-0 focus:ring-0 p-0 pl-1 pb-16 resize-none min-h-[160px] md:min-h-0 bg-transparent text-gray-800 font-medium font-sans selection:bg-[#cffafe]"
        style={{
           fontSize: '15px', 
           lineHeight: `${LINE_HEIGHT}px`, // This exact match enforces baseline typing structure identical against grid lines.
           backgroundImage: `linear-gradient(to bottom, transparent ${LINE_HEIGHT - 1}px, #e2e8f0 ${LINE_HEIGHT - 1}px, #e2e8f0 ${LINE_HEIGHT}px)`,
           backgroundSize: `100% ${LINE_HEIGHT}px`,
        }}
        aria-label="Planning workspace area"
      />
    </div>
  );
};


const DateCellGridPoint = ({ 
  day, isCurrentMonth, isActiveStart, isActiveEnd, isNodeIntermediate, handleSelect, setHover 
}: any) => {
  const isWeekendNode = day.getDay() === 0 || day.getDay() === 6;
  const inFocusBoundary = isActiveStart || isActiveEnd;

  let pillBackdropThemeClasses = "bg-transparent";
  if (isNodeIntermediate) pillBackdropThemeClasses = "bg-[#DFF1FA] "; // Lighter air-y beautiful tone instead of grey cyan blue
  if (isActiveStart && !isActiveEnd) pillBackdropThemeClasses = "bg-transparent"; 
  if (isActiveStart && isActiveEnd && !isSameDay(isActiveStart, isActiveEnd)) pillBackdropThemeClasses += isActiveEnd ? "bg-[#DFF1FA] rounded-l-full scale-100 border-none shadow-none " : " ";

  // Helper string function mapping all possible view variables locally inside simple scope 
  const getTextAndHoverAttributes = () => {
    if (inFocusBoundary) return "bg-[#0CA6DE] text-white font-extrabold shadow-[0px_3px_10px_rgba(12,166,222,0.4)] scale-[1.08] ";
    if (isNodeIntermediate) return "text-[#00557A] font-semibold";
    if (!isCurrentMonth) return "text-gray-300 font-medium pointer-events-none text-opacity-50 hover:bg-transparent cursor-default scale-100 font-light hover:text-gray-300 ";
    if (isWeekendNode) return "text-[#0CA6DE] font-semibold hover:bg-slate-50 border hover:border-[#0CA6DE]/10 hover:shadow-sm";
    
    // Normal Work Day
    return "text-slate-800 font-semibold hover:bg-slate-50 active:bg-slate-100 hover:scale-[1.03] transition-all hover:border hover:border-slate-100 transition duration-[250] ease-[cubic-bezier(.175,.885,.32,1.275)] ";
  };

  return (
    <div 
      className={`relative w-full h-11 lg:h-[3rem] flex items-center justify-center my-[1px] transition-colors duration-100 group ${pillBackdropThemeClasses}`}
      style={{
        borderTopLeftRadius: isActiveStart && pillBackdropThemeClasses.includes("bg-[#DFF1FA]") ? "99px" : "",
        borderBottomLeftRadius: isActiveStart && pillBackdropThemeClasses.includes("bg-[#DFF1FA]") ? "99px" : "",
        borderTopRightRadius: isActiveEnd && !isActiveStart && pillBackdropThemeClasses.includes("bg-[#DFF1FA]") ? "99px" : "",
        borderBottomRightRadius: isActiveEnd && !isActiveStart && pillBackdropThemeClasses.includes("bg-[#DFF1FA]") ? "99px" : "",
      }}
    >
      <button
        onClick={() => isCurrentMonth && handleSelect(day)}
        onMouseEnter={() => isCurrentMonth && setHover(day)}
        className={`w-9 h-9 lg:w-11 lg:h-11 flex justify-center text-[0.8rem] items-center rounded-[50%] will-change-transform z-10 leading-none antialiased ${getTextAndHoverAttributes()}`}
      >
        {format(day, "d")}
      </button>
    </div>
  );
};


// ============================================================================
// 4. MAIN PARENT MOUNT & STRUCTURE (Controller Composition Only)
// ============================================================================

export default function WallCalendar() {
  const [targetDisplayDate, setTargetDisplayDate] = useState(new Date(2022, 0, 1));
  const { notes, updateNotes } = useNotesPersistence();
  const { handleDateClick, setHoverDate, activeRange, rawSelection } = useDateRange();

  // Range Construction Maths 
  const monthBeginDate = startOfMonth(targetDisplayDate);
  const layoutBoardStartDate = startOfWeek(monthBeginDate, { weekStartsOn: 1 });
  const layoutBoardEndDate = endOfWeek(endOfMonth(monthBeginDate), { weekStartsOn: 1 });

  const structuralDayArray = [];
  let runnerDayIterator = layoutBoardStartDate;
  while (runnerDayIterator <= layoutBoardEndDate) {
    structuralDayArray.push(runnerDayIterator);
    runnerDayIterator = addDays(runnerDayIterator, 1);
  }

  return (
    <article className="relative max-w-4xl mx-auto md:mt-4 p-4 lg:p-0">
      <SpiralBindings />
      {/* Super Thick high polished Calendar Page drop-shadow and outer card stock curve base structure border */}
      <div className="w-full h-full shadow-[0_24px_54px_-10px_rgba(20,35,45,0.22)] bg-white rounded-t-2xl rounded-b-[20px] ring-1 ring-slate-900/5 sm:ring-[#cbd5e1]/40 mx-auto overflow-hidden block font-sans relative flex flex-col z-20 top-2 lg:top-4 transition-transform z-index-[2]">

        {/* 1. Artistic Banner Header block containing SVGS  */}
        <HeaderHeroArea
          date={targetDisplayDate}
          onPrev={() => setTargetDisplayDate(addDays(startOfMonth(targetDisplayDate), -1))}
          onNext={() => setTargetDisplayDate(addDays(endOfMonth(targetDisplayDate), 1))}
        />

        {/* 2. Interactive App View Workspace Container Setup Blocks layout */}
        <div className="w-full flex flex-col md:flex-row px-6 md:px-10 lg:px-[4.2rem] py-6 md:pt-1 pb-16 lg:pb-16 bg-white gap-y-12 gap-x-8 md:gap-x-16">
          <MeticulousNotebookLines notes={notes} onChange={updateNotes} />
          
          <div className="flex-1 min-w-[275px] h-full" onMouseLeave={() => setHoverDate(null)}>
             <div className="grid grid-cols-7 border-b border-gray-100 pb-[10px] mb-3 sticky">
              {WEEK_DAYS.map((symb, idx) => (
                <div 
                   key={symb} 
                   className={`flex justify-center select-none pt-0 mt-[1.2rem] text-[0.68rem] tracking-[0.2em] w-full font-bold uppercase transition opacity-[0.8] z-[2] leading-none mb-1 text-gray-800 ${idx >= 5 ? "!text-[#0CA6DE]" : " "}`} 
                > 
                    {symb} 
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 h-[auto]" role="list">
              {structuralDayArray.map((idxDate) => (
                <DateCellGridPoint
                  key={idxDate.toString()}
                  day={idxDate}
                  isCurrentMonth={isSameMonth(idxDate, monthBeginDate)}
                  isActiveStart={activeRange.start && isSameDay(idxDate, activeRange.start)}
                  isActiveEnd={activeRange.end && isSameDay(idxDate, activeRange.end)}
                  isNodeIntermediate={activeRange.start && activeRange.end && isAfter(idxDate, activeRange.start) && isBefore(idxDate, activeRange.end)}
                  handleSelect={handleDateClick}
                  setHover={setHoverDate}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}