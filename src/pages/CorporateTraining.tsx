import { CheckCircle2, Building, Users, Presentation, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CorporateTraining() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-20 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Corporate Training Solutions</h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Upskill your workforce with cutting-edge training in AI, digital transformation, and leadership. Tailored for African enterprises.
          </p>
          <Link to="/request-consultation" className="inline-block bg-primary-600 text-white px-8 py-4 rounded-full font-bold hover:bg-primary-700 transition">
            Request a Consultation
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Who We Train</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Hotels', 'Government', 'NGOs', 'Universities', 'SMEs', 'Tour Companies'].map((sector, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-6 text-center hover:shadow-md transition">
                <Building className="w-8 h-8 text-primary-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900">{sector}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Transform Your Team's Capabilities</h2>
            <div className="space-y-6">
              {[
                { icon: Presentation, title: 'Staff AI Training', desc: 'Equip your team with the latest tools to automate workflows and increase productivity.' },
                { icon: Users, title: 'Tourism Training', desc: 'Digital marketing and customer experience for the modern hospitality sector.' },
                { icon: LineChart, title: 'Digital Transformation', desc: 'End-to-end guidance to move your legacy systems into the digital era.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 bg-white p-3 rounded-lg shadow-sm h-fit">
                    <item.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" alt="Corporate training" className="rounded-2xl shadow-xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
