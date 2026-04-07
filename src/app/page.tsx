import WallCalendar from "../components/WallCalendar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f7f9] p-4 md:p-12 font-sans flex items-center justify-center">
      <div className="max-w-5xl w-full mx-auto">
        <header className="mb-12 text-center flex flex-col items-center">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Interactive Calendar</h1>
          <p className="text-gray-500 mt-2 max-w-md">
            Select your travel dates, add monthly notes, and plan your next adventure.
          </p>
        </header>
        
        {/* Render the Component */}
        <WallCalendar />
        
      </div>
    </main>
  );
}