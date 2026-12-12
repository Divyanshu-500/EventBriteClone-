import React from 'react';
import { useNavigate } from 'react-router-dom';
import concertImg from '../../assets/event.png';

const InterestsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Top-left logo */}
      <div className="absolute top-6 left-8">
        <span className="text-[#f05537] font-bold text-2xl">eventbrite</span>
      </div>

      <div className="flex flex-1 flex-col md:flex-row items-stretch justify-between pr-8">
      {/* Left panel */}
      <div className="flex-1 flex flex-col justify-center px-8 py-12 md:px-16 max-w-2xl">
        <h1 className="font-extrabold text-gray-900 leading-tight mb-3" style={{ fontSize: '56px' }}>
          Welcome to<br />Eventbrite!
        </h1>
        <p className="font-bold text-gray-800 mb-8" style={{ fontSize: '26px' }}>
          Thanks for being here. What can we<br />help you with first?
        </p>

        <div className="flex flex-wrap gap-3">
          {['Find an experience', 'Organize an event', 'Find my tickets'].map(label => (
            <button
              key={label}
              onClick={() => navigate('/')}
              className="rounded-full px-4 py-2 text-sm text-gray-700 transition-colors"
              style={{ backgroundColor: '#efedf2' }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Right panel — concert image with SVG overlay */}
      <div className="hidden md:flex flex-shrink-0 justify-end relative" style={{ width: '600px' }}>
        <img
          src={concertImg}
          alt="Concert crowd"
          className="h-full object-cover"
          style={{ width: '600px' }}
        />
        {/* Eventbrite logo SVG centered on image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg width="78.95" height="96.3" viewBox="0 0 81 98" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M72.5975 65.0623H72.6101L62.9 57.2837L41.2203 40.5059C40.6869 40.0963 41.2329 39.2686 41.8209 39.598L54.3491 46.6503C60.0273 49.8513 67.2049 47.9974 70.6446 42.4443C74.269 36.5828 72.3539 28.8633 66.3985 25.4089L48.0115 14.7249C47.4319 14.3828 47.8561 13.496 48.4861 13.7409L56.932 17.1404C56.932 17.1404 57.1504 17.2206 57.226 17.2502C58.1248 17.5627 59.0865 17.7358 60.0903 17.7358C64.6724 17.7358 68.4354 14.0914 68.7588 9.75871C69.1788 4.15065 64.9117 0.231762 59.8131 0.231762C57.3142 0.231762 20.767 0.227539 20.767 0.227539C15.7565 0.227539 11.5441 4.34913 11.6112 9.37443C11.6406 12.0475 12.8376 14.4335 14.6982 16.0678C16.1009 17.2967 20.8342 21.1058 23.0895 22.9174C23.4927 23.2426 23.2617 23.8887 22.7493 23.8887H15.0257C6.74781 23.8887 0.0742188 30.6665 0.0742188 38.9815C0.0742188 43.5 2.01876 47.5033 5.15186 50.2651L49.2756 92.4143C52.6523 95.8433 57.3856 97.921 62.6018 97.7648C72.2405 97.4776 80.0187 89.4414 80.0439 79.7539C80.0607 73.7151 77.1165 68.3604 72.5933 65.0666L72.5975 65.0623Z" fill="#EAF5BE"/>
          </svg>
        </div>
      </div>
      </div>
    </div>
  );
};

export default InterestsPage;
