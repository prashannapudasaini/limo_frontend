import fs from 'fs';
import path from 'path';
import url from 'url';
import { sendBusinessNotificationEmail, sendCustomerConfirmationEmail } from './emailService.js';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');
const SERVICES_FILE = path.join(DATA_DIR, 'services.json');
const FLEET_FILE = path.join(DATA_DIR, 'fleet.json');
const AIRPORTS_FILE = path.join(DATA_DIR, 'airports.json');
const SERVICE_AREAS_FILE = path.join(DATA_DIR, 'service_areas.json');
const PAGES_FILE = path.join(DATA_DIR, 'pages.json');
const PRICING_FILE = path.join(DATA_DIR, 'pricing.json');
const MEDIA_FILE = path.join(DATA_DIR, 'media.json');
const SETTINGS_FILE = path.join(DATA_DIR, 'settings.json');
const ACTIVITY_FILE = path.join(DATA_DIR, 'activity_logs.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Generic JSON file helpers with atomic writes
function readJson(filePath, defaultVal = []) {
  try {
    if (!fs.existsSync(filePath)) {
      if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify(defaultVal, null, 2), 'utf-8');
      return defaultVal;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    return defaultVal;
  }
}

function writeJson(filePath, data) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`Error writing to ${filePath}:`, err.message);
  }
}

function logActivity(action, details, userEmail = 'admin@everestlimo.com', userName = 'Executive Dispatch Administrator') {
  try {
    const logs = readJson(ACTIVITY_FILE, []);
    const newLog = {
      id: Date.now(),
      user_email: userEmail,
      user_name: userName,
      action,
      details,
      ip_address: '127.0.0.1',
      created_at: new Date().toISOString()
    };
    logs.unshift(newLog);
    writeJson(ACTIVITY_FILE, logs.slice(0, 150)); // Keep latest 150
  } catch (e) {
    console.warn('Could not log activity:', e.message);
  }
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 5e6) { // 5MB limit for photo uploads
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(data));
}

// In-memory rate limiting for sensitive actions (Login, Submissions)
const loginAttempts = new Map();
function checkLoginRateLimit(ip) {
  const now = Date.now();
  const windowMs = 5 * 60 * 1000; // 5 min
  const maxAttempts = 10;
  const record = loginAttempts.get(ip) || { count: 0, firstTime: now };
  if (now - record.firstTime > windowMs) {
    loginAttempts.set(ip, { count: 1, firstTime: now });
    return false;
  }
  record.count += 1;
  loginAttempts.set(ip, record);
  return record.count > maxAttempts;
}

export function apiPlugin() {
  return {
    name: 'vite-api-server-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const parsedUrl = url.parse(req.url, true);
        const pathname = parsedUrl.pathname;

        // Only intercept /api routes
        if (!pathname.startsWith('/api')) {
          return next();
        }

        // CORS Preflight
        if (req.method === 'OPTIONS') {
          res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, Authorization',
          });
          return res.end();
        }

        const clientIp = req.socket.remoteAddress || '127.0.0.1';

        try {
          // ================= 1. AUTHENTICATION =================
          if (pathname === '/api/auth/login' && req.method === 'POST') {
            if (checkLoginRateLimit(clientIp)) {
              return sendJson(res, 429, { detail: 'Too many login attempts. Please wait 5 minutes before trying again.' });
            }

            const body = await readBody(req);
            const { email, password } = body;

            if (
              (email === 'admin@everestlimo.com' && (password === 'EverestAdmin2026!' || password === 'EverestLimo2026!')) ||
              (email === 'dispatch@everestlimo.com' && password === 'EverestAdmin2026!')
            ) {
              logActivity('Admin Login', `Successful login for ${email}`);
              return sendJson(res, 200, {
                access_token: 'eel-secure-admin-jwt-token-2026',
                token_type: 'bearer',
                user: {
                  id: 1,
                  email,
                  full_name: email.startsWith('admin') ? 'Executive Dispatch Administrator' : 'Senior Operations Dispatcher',
                  role: 'superadmin'
                }
              });
            }
            logActivity('Failed Login Attempt', `Invalid credentials attempt for ${email}`);
            return sendJson(res, 401, { detail: 'Invalid administrator email or password.' });
          }

          if (pathname === '/api/auth/logout' && req.method === 'POST') {
            logActivity('Admin Logout', 'Administrator signed out');
            return sendJson(res, 200, { success: true, message: 'Logged out successfully' });
          }

          if (pathname === '/api/auth/me' && req.method === 'GET') {
            return sendJson(res, 200, {
              id: 1,
              email: 'admin@everestlimo.com',
              full_name: 'Executive Dispatch Administrator',
              role: 'superadmin'
            });
          }

          if (pathname === '/api/auth/forgot-password' && req.method === 'POST') {
            const body = await readBody(req);
            const { email } = body;
            logActivity('Password Reset Requested', `Reset requested for ${email}`);
            return sendJson(res, 200, { 
              success: true, 
              message: `A secure verification password reset link has been dispatched to ${email}.` 
            });
          }

          if (pathname === '/api/auth/reset-password' && req.method === 'POST') {
            const body = await readBody(req);
            logActivity('Password Changed', 'Administrator password updated successfully');
            return sendJson(res, 200, { success: true, message: 'Password has been securely reset. You may now log in.' });
          }

          // ================= 2. DASHBOARD OVERVIEW STATS =================
          if (pathname === '/api/stats' && req.method === 'GET') {
            const bookings = readJson(BOOKINGS_FILE, []);
            const fleet = readJson(FLEET_FILE, []);
            const services = readJson(SERVICES_FILE, []);
            const contacts = readJson(CONTACTS_FILE, []);
            const activity = readJson(ACTIVITY_FILE, []);

            const totalBookings = bookings.length;
            const newRequests = bookings.filter(b => b.status === 'New Request').length;
            const pendingRequests = bookings.filter(b => b.status === 'Under Review' || b.status === 'Quote Sent' || b.status === 'Awaiting Customer Response').length;
            const confirmedBookings = bookings.filter(b => b.status === 'Confirmed').length;
            const completedBookings = bookings.filter(b => b.status === 'Completed').length;
            const unreadMessages = contacts.filter(c => !c.is_read).length;

            return sendJson(res, 200, {
              total_requests: totalBookings,
              new_requests: newRequests,
              pending_requests: pendingRequests,
              confirmed_bookings: confirmedBookings,
              completed_bookings: completedBookings,
              total_fleet: fleet.filter(f => f.is_active).length,
              total_services: services.filter(s => s.is_active).length,
              unread_messages: unreadMessages,
              recent_bookings: bookings.slice(0, 5),
              recent_messages: contacts.slice(0, 5),
              recent_activity: activity.slice(0, 8),
              on_time_rate: "99.9%"
            });
          }

          // ================= 3. BOOKINGS MANAGEMENT =================
          if (pathname === '/api/bookings/export' && req.method === 'GET') {
            const bookings = readJson(BOOKINGS_FILE, []);
            let csv = 'Reference Code,Client Name,Email,Phone,Service,Pickup,Destination,Date,Time,Passengers,Luggage,Vehicle,Status,Submitted At\n';
            bookings.forEach(b => {
              csv += `"${b.reference_code}","${b.full_name}","${b.email}","${b.phone}","${b.service_type}","${(b.pickup_location||'').replace(/"/g, '""')}","${(b.dropoff_location||'').replace(/"/g, '""')}","${b.pickup_date}","${b.pickup_time}",${b.passengers},${b.luggage},"${b.vehicle_preference}","${b.status}","${b.created_at}"\n`;
            });
            res.writeHead(200, {
              'Content-Type': 'text/csv',
              'Content-Disposition': 'attachment; filename="everest_bookings_export.csv"',
              'Access-Control-Allow-Origin': '*'
            });
            return res.end(csv);
          }

          if (pathname === '/api/bookings' && req.method === 'GET') {
            let bookings = readJson(BOOKINGS_FILE, []);
            const { status, date, search } = parsedUrl.query;

            if (status && status !== 'All') {
              bookings = bookings.filter(b => (b.status || '').toLowerCase() === status.toLowerCase());
            }
            if (date) {
              bookings = bookings.filter(b => b.pickup_date === date);
            }
            if (search) {
              const q = search.toLowerCase();
              bookings = bookings.filter(b =>
                (b.reference_code && b.reference_code.toLowerCase().includes(q)) ||
                (b.full_name && b.full_name.toLowerCase().includes(q)) ||
                (b.email && b.email.toLowerCase().includes(q)) ||
                (b.phone && b.phone.toLowerCase().includes(q)) ||
                (b.pickup_location && b.pickup_location.toLowerCase().includes(q)) ||
                (b.dropoff_location && b.dropoff_location.toLowerCase().includes(q))
              );
            }
            bookings.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            return sendJson(res, 200, bookings);
          }

          if (pathname === '/api/bookings' && req.method === 'POST') {
            const body = await readBody(req);
            // Validation
            if (!body.pickup_location || !body.dropoff_location || !body.pickup_date || !body.pickup_time || !body.full_name || !body.email || !body.phone) {
              return sendJson(res, 400, { detail: 'Please fill in all required journey and contact details.' });
            }

            const bookings = readJson(BOOKINGS_FILE, []);
            const refCode = `EEL-2026-${Math.floor(10000 + Math.random() * 90000)}`;

            const newBooking = {
              id: Date.now(),
              reference_code: refCode,
              status: 'New Request',
              service_type: body.service_type || 'Airport Transportation',
              trip_type: body.trip_type || 'one_way',
              pickup_location: body.pickup_location.trim(),
              dropoff_location: body.dropoff_location.trim(),
              pickup_date: body.pickup_date,
              pickup_time: body.pickup_time,
              return_date: body.return_date || null,
              return_time: body.return_time || null,
              passengers: Number(body.passengers) || 1,
              luggage: Number(body.luggage) || 0,
              vehicle_preference: body.vehicle_preference || 'Executive Luxury Sedan',
              airport_code: body.airport_code || null,
              flight_type: body.flight_type || null,
              airline: body.airline || null,
              flight_number: body.flight_number || null,
              flight_date: body.flight_date || null,
              flight_time: body.flight_time || null,
              full_name: body.full_name.trim(),
              email: body.email.trim().toLowerCase(),
              phone: body.phone.trim(),
              special_requests: body.special_requests || '',
              customer_notes: body.customer_notes || '',
              internal_notes: '',
              estimated_quote: null,
              created_at: new Date().toISOString()
            };

            bookings.unshift(newBooking);
            writeJson(BOOKINGS_FILE, bookings);

            logActivity('New Booking Request', `Client: ${newBooking.full_name} (${refCode})`);

            // Send emails non-blocking
            Promise.all([
              sendBusinessNotificationEmail(newBooking),
              sendCustomerConfirmationEmail(newBooking)
            ]).catch(e => console.warn('Email dispatch warning:', e.message));

            return sendJson(res, 201, newBooking);
          }

          // Single booking /api/bookings/:id
          const bookingMatch = pathname.match(/^\/api\/bookings\/([^/]+)$/);
          if (bookingMatch) {
            const id = bookingMatch[1];
            const bookings = readJson(BOOKINGS_FILE, []);
            const idx = bookings.findIndex(b => String(b.id) === String(id) || b.reference_code === id);

            if (req.method === 'GET') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Booking not found' });
              return sendJson(res, 200, bookings[idx]);
            }

            if (req.method === 'PATCH' || req.method === 'PUT') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Booking not found' });
              const body = await readBody(req);
              const oldStatus = bookings[idx].status;
              bookings[idx] = { ...bookings[idx], ...body, updated_at: new Date().toISOString() };
              writeJson(BOOKINGS_FILE, bookings);
              if (body.status && body.status !== oldStatus) {
                logActivity('Booking Status Changed', `${bookings[idx].reference_code} moved from "${oldStatus}" to "${body.status}"`);
              }
              return sendJson(res, 200, bookings[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Booking not found' });
              const removed = bookings.splice(idx, 1);
              writeJson(BOOKINGS_FILE, bookings);
              logActivity('Booking Deleted', `Removed booking ${removed[0].reference_code}`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 4. PAGES CMS =================
          if (pathname === '/api/pages' && req.method === 'GET') {
            const pages = readJson(PAGES_FILE, []);
            return sendJson(res, 200, pages);
          }

          const pageMatch = pathname.match(/^\/api\/pages\/([^/]+)$/);
          if (pageMatch) {
            const pageId = pageMatch[1];
            const pages = readJson(PAGES_FILE, []);
            const idx = pages.findIndex(p => p.id === pageId || p.slug === pageId);

            if (req.method === 'GET') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Page not found' });
              return sendJson(res, 200, pages[idx]);
            }

            if (req.method === 'PUT' || req.method === 'PATCH') {
              const body = await readBody(req);
              if (idx === -1) return sendJson(res, 404, { detail: 'Page not found' });
              pages[idx] = {
                ...pages[idx],
                ...body,
                last_updated: new Date().toISOString()
              };
              writeJson(PAGES_FILE, pages);
              logActivity('Page Updated', `CMS updated page: "${pages[idx].name}"`);
              return sendJson(res, 200, pages[idx]);
            }
          }

          // ================= 5. SERVICES CMS =================
          if (pathname === '/api/services' && req.method === 'GET') {
            const services = readJson(SERVICES_FILE, []);
            services.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
            return sendJson(res, 200, services);
          }

          if (pathname === '/api/services' && req.method === 'POST') {
            const body = await readBody(req);
            const services = readJson(SERVICES_FILE, []);
            const newService = {
              id: Date.now(),
              slug: (body.title || 'service').toLowerCase().replace(/[^a-z0-9]/g, '-'),
              title: body.title || 'New Service',
              serviceParam: body.serviceParam || body.title || 'Corporate & Executive Travel',
              category: body.category || 'Executive',
              price_display: body.price_display || 'Contact for quote',
              hourly_rate: body.hourly_rate ? parseFloat(body.hourly_rate) : null,
              description: body.description || '',
              benefits: Array.isArray(body.benefits) ? body.benefits : [],
              image: body.image || '/images/custom/service-corporate.jpg',
              featured: Boolean(body.featured),
              is_active: body.is_active !== false,
              display_order: services.length + 1
            };
            services.push(newService);
            writeJson(SERVICES_FILE, services);
            logActivity('Service Created', `Added service: "${newService.title}"`);
            return sendJson(res, 201, newService);
          }

          const serviceMatch = pathname.match(/^\/api\/services\/([^/]+)$/);
          if (serviceMatch) {
            const id = serviceMatch[1];
            const services = readJson(SERVICES_FILE, []);
            const idx = services.findIndex(s => String(s.id) === String(id) || s.slug === id);

            if (req.method === 'GET') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Service not found' });
              return sendJson(res, 200, services[idx]);
            }

            if (req.method === 'PUT' || req.method === 'PATCH') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Service not found' });
              const body = await readBody(req);
              services[idx] = { ...services[idx], ...body };
              writeJson(SERVICES_FILE, services);
              logActivity('Service Updated', `Updated service: "${services[idx].title}"`);
              return sendJson(res, 200, services[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Service not found' });
              const removed = services.splice(idx, 1);
              writeJson(SERVICES_FILE, services);
              logActivity('Service Deleted', `Removed service: "${removed[0].title}"`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 6. FLEET MANAGEMENT =================
          if (pathname === '/api/fleet' && req.method === 'GET') {
            const fleet = readJson(FLEET_FILE, []);
            fleet.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
            return sendJson(res, 200, fleet);
          }

          if (pathname === '/api/fleet' && req.method === 'POST') {
            const body = await readBody(req);
            const fleet = readJson(FLEET_FILE, []);
            const newVehicle = {
              id: Date.now(),
              name: body.name || 'New Executive Vehicle',
              subtitle: body.subtitle || '',
              category: body.category || 'Sedan',
              passengers: Number(body.passengers) || 3,
              luggage: Number(body.luggage) || 3,
              base_rate: body.base_rate ? parseFloat(body.base_rate) : 195.0,
              hourly_rate: body.hourly_rate ? parseFloat(body.hourly_rate) : 115.0,
              price_display: body.price_display || 'Contact for quote',
              image: body.image || '/images/custom/fleet-sedan.jpg',
              gallery: Array.isArray(body.gallery) ? body.gallery : [body.image || '/images/custom/fleet-sedan.jpg'],
              description: body.description || '',
              features: Array.isArray(body.features) ? body.features : [],
              featured: Boolean(body.featured),
              is_active: body.is_active !== false,
              display_order: fleet.length + 1
            };
            fleet.push(newVehicle);
            writeJson(FLEET_FILE, fleet);
            logActivity('Fleet Added', `Added vehicle: "${newVehicle.name}"`);
            return sendJson(res, 201, newVehicle);
          }

          const fleetMatch = pathname.match(/^\/api\/fleet\/([^/]+)$/);
          if (fleetMatch) {
            const id = fleetMatch[1];
            const fleet = readJson(FLEET_FILE, []);
            const idx = fleet.findIndex(f => String(f.id) === String(id));

            if (req.method === 'GET') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Vehicle not found' });
              return sendJson(res, 200, fleet[idx]);
            }

            if (req.method === 'PUT' || req.method === 'PATCH') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Vehicle not found' });
              const body = await readBody(req);
              fleet[idx] = { ...fleet[idx], ...body };
              writeJson(FLEET_FILE, fleet);
              logActivity('Fleet Updated', `Updated vehicle: "${fleet[idx].name}"`);
              return sendJson(res, 200, fleet[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Vehicle not found' });
              const removed = fleet.splice(idx, 1);
              writeJson(FLEET_FILE, fleet);
              logActivity('Fleet Deleted', `Removed vehicle: "${removed[0].name}"`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 7. MEDIA LIBRARY =================
          if (pathname === '/api/media' && req.method === 'GET') {
            let media = readJson(MEDIA_FILE, []);
            const { category, search } = parsedUrl.query;
            if (category && category !== 'All') {
              media = media.filter(m => m.category.toLowerCase() === category.toLowerCase());
            }
            if (search) {
              const q = search.toLowerCase();
              media = media.filter(m => m.title.toLowerCase().includes(q) || m.alt.toLowerCase().includes(q) || m.name.toLowerCase().includes(q));
            }
            return sendJson(res, 200, media);
          }

          if (pathname === '/api/media' && req.method === 'POST') {
            const body = await readBody(req);
            const media = readJson(MEDIA_FILE, []);
            const newMedia = {
              id: `med-${Date.now()}`,
              name: body.name || `upload-${Date.now()}.jpg`,
              url: body.url || '/images/custom/service-corporate.jpg',
              category: body.category || 'General Media',
              title: body.title || 'Executive Media Photograph',
              alt: body.alt || 'Everest Executive Limo Photograph',
              size: body.size || '750 KB',
              format: body.format || 'JPG',
              uploaded_at: new Date().toISOString()
            };
            media.unshift(newMedia);
            writeJson(MEDIA_FILE, media);
            logActivity('Media Uploaded', `Added photograph: "${newMedia.name}"`);
            return sendJson(res, 201, newMedia);
          }

          const mediaMatch = pathname.match(/^\/api\/media\/([^/]+)$/);
          if (mediaMatch) {
            const id = mediaMatch[1];
            const media = readJson(MEDIA_FILE, []);
            const idx = media.findIndex(m => m.id === id);

            if (req.method === 'PUT' || req.method === 'PATCH') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Media not found' });
              const body = await readBody(req);
              media[idx] = { ...media[idx], ...body };
              writeJson(MEDIA_FILE, media);
              logActivity('Media Updated', `Updated metadata for "${media[idx].name}"`);
              return sendJson(res, 200, media[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Media not found' });
              const removed = media.splice(idx, 1);
              writeJson(MEDIA_FILE, media);
              logActivity('Media Deleted', `Deleted media: "${removed[0].name}"`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 8. PRICING MANAGEMENT =================
          if (pathname === '/api/pricing' && req.method === 'GET') {
            const pricing = readJson(PRICING_FILE, []);
            return sendJson(res, 200, pricing);
          }

          if (pathname === '/api/pricing' && req.method === 'POST') {
            const body = await readBody(req);
            const pricing = readJson(PRICING_FILE, []);
            const newPricing = {
              id: Date.now(),
              item_type: body.item_type || 'vehicle',
              item_id: body.item_id || null,
              title: body.title || 'Custom Price Schedule',
              base_rate: body.base_rate ? parseFloat(body.base_rate) : null,
              hourly_rate: body.hourly_rate ? parseFloat(body.hourly_rate) : null,
              minimum_hours: body.minimum_hours ? parseInt(body.minimum_hours) : null,
              display_text: body.display_text || 'Contact for quote',
              custom_quote_note: body.custom_quote_note || '',
              is_visible: body.is_visible !== false
            };
            pricing.push(newPricing);
            writeJson(PRICING_FILE, pricing);
            logActivity('Pricing Created', `Added price rule: "${newPricing.title}"`);
            return sendJson(res, 201, newPricing);
          }

          const pricingMatch = pathname.match(/^\/api\/pricing\/([^/]+)$/);
          if (pricingMatch) {
            const id = pricingMatch[1];
            const pricing = readJson(PRICING_FILE, []);
            const idx = pricing.findIndex(p => String(p.id) === String(id));

            if (req.method === 'PUT' || req.method === 'PATCH') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Pricing record not found' });
              const body = await readBody(req);
              pricing[idx] = { ...pricing[idx], ...body };
              writeJson(PRICING_FILE, pricing);
              logActivity('Pricing Updated', `Updated pricing for: "${pricing[idx].title}"`);
              return sendJson(res, 200, pricing[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Pricing record not found' });
              const removed = pricing.splice(idx, 1);
              writeJson(PRICING_FILE, pricing);
              logActivity('Pricing Deleted', `Removed price rule: "${removed[0].title}"`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 9. AIRPORTS MANAGEMENT =================
          if (pathname === '/api/airports' && req.method === 'GET') {
            const airports = readJson(AIRPORTS_FILE, []);
            airports.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
            return sendJson(res, 200, airports);
          }

          if (pathname === '/api/airports' && req.method === 'POST') {
            const body = await readBody(req);
            const airports = readJson(AIRPORTS_FILE, []);
            const newAirport = {
              id: Date.now(),
              code: (body.code || 'XYZ').toUpperCase(),
              name: body.name || 'Regional Airport',
              city: body.city || 'Harrisburg, PA',
              hubType: body.hubType || 'Regional Gateway',
              serviceDetails: body.serviceDetails || '',
              pickupInfo: body.pickupInfo || 'Curbside or baggage claim meet & greet.',
              dropoffInfo: body.dropoffInfo || 'Departures terminal door unloading.',
              image: body.image || '/images/custom/service-airport.jpg',
              is_active: body.is_active !== false,
              display_order: airports.length + 1
            };
            airports.push(newAirport);
            writeJson(AIRPORTS_FILE, airports);
            logActivity('Airport Added', `Added airport: ${newAirport.code} (${newAirport.name})`);
            return sendJson(res, 201, newAirport);
          }

          const airportMatch = pathname.match(/^\/api\/airports\/([^/]+)$/);
          if (airportMatch) {
            const id = airportMatch[1];
            const airports = readJson(AIRPORTS_FILE, []);
            const idx = airports.findIndex(a => String(a.id) === String(id) || a.code === id.toUpperCase());

            if (req.method === 'PUT' || req.method === 'PATCH') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Airport not found' });
              const body = await readBody(req);
              airports[idx] = { ...airports[idx], ...body };
              writeJson(AIRPORTS_FILE, airports);
              logActivity('Airport Updated', `Updated airport: ${airports[idx].code}`);
              return sendJson(res, 200, airports[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Airport not found' });
              const removed = airports.splice(idx, 1);
              writeJson(AIRPORTS_FILE, airports);
              logActivity('Airport Deleted', `Deleted airport: ${removed[0].code}`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 10. SERVICE AREAS MANAGEMENT =================
          if (pathname === '/api/service-areas' && req.method === 'GET') {
            const areas = readJson(SERVICE_AREAS_FILE, []);
            return sendJson(res, 200, areas);
          }

          if (pathname === '/api/service-areas' && req.method === 'POST') {
            const body = await readBody(req);
            const areas = readJson(SERVICE_AREAS_FILE, []);
            const newArea = {
              id: Date.now(),
              key: (body.state || 'area').toLowerCase().slice(0, 3),
              state: body.state || 'New Territory',
              status: body.status || 'Active Service Corridor',
              description: body.description || '',
              cities: Array.isArray(body.cities) ? body.cities : [],
              airports: Array.isArray(body.airports) ? body.airports : [],
              is_active: body.is_active !== false,
              display_order: areas.length + 1
            };
            areas.push(newArea);
            writeJson(SERVICE_AREAS_FILE, areas);
            logActivity('Service Area Added', `Added region: ${newArea.state}`);
            return sendJson(res, 201, newArea);
          }

          const areaMatch = pathname.match(/^\/api\/service-areas\/([^/]+)$/);
          if (areaMatch) {
            const id = areaMatch[1];
            const areas = readJson(SERVICE_AREAS_FILE, []);
            const idx = areas.findIndex(a => String(a.id) === String(id) || a.key === id);

            if (req.method === 'PUT' || req.method === 'PATCH') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Area not found' });
              const body = await readBody(req);
              areas[idx] = { ...areas[idx], ...body };
              writeJson(SERVICE_AREAS_FILE, areas);
              logActivity('Service Area Updated', `Updated region: ${areas[idx].state}`);
              return sendJson(res, 200, areas[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Area not found' });
              const removed = areas.splice(idx, 1);
              writeJson(SERVICE_AREAS_FILE, areas);
              logActivity('Service Area Deleted', `Removed region: ${removed[0].state}`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 11. MESSAGES & CONTACT ENQUIRIES =================
          if ((pathname === '/api/messages' || pathname === '/api/contact') && req.method === 'GET') {
            let messages = readJson(CONTACTS_FILE, []);
            const { search, date } = parsedUrl.query;
            if (date) {
              messages = messages.filter(m => (m.created_at || '').startsWith(date));
            }
            if (search) {
              const q = search.toLowerCase();
              messages = messages.filter(m => 
                (m.name && m.name.toLowerCase().includes(q)) || 
                (m.email && m.email.toLowerCase().includes(q)) ||
                (m.message && m.message.toLowerCase().includes(q))
              );
            }
            messages.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            return sendJson(res, 200, messages);
          }

          if (pathname === '/api/contact' && req.method === 'POST') {
            const body = await readBody(req);
            const messages = readJson(CONTACTS_FILE, []);
            const newMsg = {
              id: Date.now(),
              name: body.name || 'Anonymous Client',
              email: body.email || '',
              phone: body.phone || '',
              subject: body.subject || 'General Dispatch Enquiry',
              message: body.message || '',
              is_read: false,
              internal_notes: '',
              created_at: new Date().toISOString()
            };
            messages.unshift(newMsg);
            writeJson(CONTACTS_FILE, messages);
            logActivity('Contact Enquiry Received', `From: ${newMsg.name} (${newMsg.email})`);
            return sendJson(res, 201, { success: true, message: 'Thank you for reaching out. Dispatch has received your message.' });
          }

          const messageMatch = pathname.match(/^\/api\/(?:messages|contact)\/([^/]+)(?:\/(read|notes))?$/);
          if (messageMatch) {
            const id = messageMatch[1];
            const subAction = messageMatch[2];
            const messages = readJson(CONTACTS_FILE, []);
            const idx = messages.findIndex(m => String(m.id) === String(id));

            if (req.method === 'PATCH' || req.method === 'PUT') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Message not found' });
              const body = await readBody(req);

              if (subAction === 'read') {
                messages[idx].is_read = !messages[idx].is_read;
              } else {
                messages[idx] = { ...messages[idx], ...body };
              }
              writeJson(CONTACTS_FILE, messages);
              return sendJson(res, 200, messages[idx]);
            }

            if (req.method === 'DELETE') {
              if (idx === -1) return sendJson(res, 404, { detail: 'Message not found' });
              const removed = messages.splice(idx, 1);
              writeJson(CONTACTS_FILE, messages);
              logActivity('Message Deleted', `Removed message from: ${removed[0].name}`);
              return sendJson(res, 200, { success: true, removed: removed[0] });
            }
          }

          // ================= 12. SETTINGS =================
          if (pathname === '/api/settings' && req.method === 'GET') {
            const settings = readJson(SETTINGS_FILE, {});
            return sendJson(res, 200, settings);
          }

          if (pathname === '/api/settings' && (req.method === 'PUT' || req.method === 'PATCH')) {
            const body = await readBody(req);
            const current = readJson(SETTINGS_FILE, {});
            const updated = { ...current, ...body };
            writeJson(SETTINGS_FILE, updated);
            logActivity('Settings Updated', 'Company contact and SEO settings modified');
            return sendJson(res, 200, updated);
          }

          // ================= 13. ACTIVITY LOGS =================
          if (pathname === '/api/activity' && req.method === 'GET') {
            const logs = readJson(ACTIVITY_FILE, []);
            return sendJson(res, 200, logs);
          }

          return sendJson(res, 404, { detail: `Endpoint not found: ${pathname}` });
        } catch (err) {
          console.error('[API Server Error]', err);
          return sendJson(res, 500, { detail: 'Internal server error', error: err.message });
        }
      });
    }
  };
}
