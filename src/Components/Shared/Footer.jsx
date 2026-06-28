import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white text-slate-700 py-12 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              <span className="text-primary">Dhurandhar</span> Academy
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              DISCIPLINE SE DIRECTION, DIRECTION SE SELECTION.
            </p>
            <div className="pt-4 space-y-2">
              <p className="font-semibold text-slate-900">Call Us:</p>
              <p>9457425096, 8859781258</p>
              <p>7900408988, 9410938914</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-slate-900 mb-4">Our Locations</h4>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <div className="mt-1 text-primary">📍</div>
                <p>Ganpati Complex, Near Uttarakhand Gramin Bank, Motahaldu</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 text-primary">📍</div>
                <p>Main Market, Near Railway Fatak, Halduchaur (Nainital DC)</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xl font-semibold text-slate-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/programs" className="hover:text-primary transition-colors">Programs & Courses</Link></li>
              <li><Link href="/faculty" className="hover:text-primary transition-colors">Our Faculty</Link></li>
              <li><Link href="/results" className="hover:text-primary transition-colors">Student Results</Link></li>
              <li><Link href="/testimonials" className="hover:text-primary transition-colors">Testimonials</Link></li>
              <li><Link href="/#seminar" className="hover:text-primary transition-colors">Upcoming Seminar</Link></li>
            </ul>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© 2026 Dhurandhar Defence & Fitness Academy. All rights reserved.</p>
          <p>
            Made by <a href="https://www.vhbuyio.in" target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">VhBuyio</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
