/**
 * Everest Executive Limousine - Executive Calendar Integration Utility
 * Generates seamless 1-click Google Calendar URLs and downloadable Apple / Outlook (.ics) files.
 * Optimizes travel management for Executive Assistants, VIP Corporate Travelers, and Flight Crews.
 */

// Format date and time string into iCal UTC / local format YYYYMMDDTHHMMSS
export const formatCalendarDateTime = (dateStr, timeStr) => {
  if (!dateStr) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    dateStr = d.toISOString().split('T')[0];
  }
  if (!timeStr) {
    timeStr = "09:00";
  }

  const cleanDate = dateStr.replace(/-/g, '');
  const cleanTime = timeStr.replace(/:/g, '') + '00';
  return `${cleanDate}T${cleanTime}`;
};

// Calculate end time by adding duration hours (default 2h for executive transfer)
export const calculateEndDateTime = (dateStr, timeStr, durationHours = 2) => {
  const [year, month, day] = (dateStr || '2026-11-15').split('-').map(Number);
  const [hour, minute] = (timeStr || '09:00').split(':').map(Number);
  
  const startDate = new Date(year, month - 1, day, hour, minute);
  const endDate = new Date(startDate.getTime() + durationHours * 60 * 60 * 1000);

  const pad = (n) => String(n).padStart(2, '0');
  const eDateStr = `${endDate.getFullYear()}${pad(endDate.getMonth() + 1)}${pad(endDate.getDate())}`;
  const eTimeStr = `${pad(endDate.getHours())}${pad(endDate.getMinutes())}00`;

  return `${eDateStr}T${eTimeStr}`;
};

/**
 * Generate 1-Click Direct Google Calendar Sync URL
 */
export const generateGoogleCalendarUrl = ({
  title = "Everest Executive Limousine Chauffeur Service",
  description = "",
  location = "",
  startDate = "",
  startTime = "",
  durationHours = 2,
  referenceCode = ""
}) => {
  const dtStart = formatCalendarDateTime(startDate, startTime);
  const dtEnd = calculateEndDateTime(startDate, startTime, durationHours);

  const fullDescription = [
    `EVEREST EXECUTIVE LIMOUSINE - VIP DISPATCH CONFIRMATION`,
    referenceCode ? `Booking Reference: ${referenceCode}` : '',
    description,
    `24/7 Priority Chauffeur Dispatch: +1 (717) 555-0199`,
    `Website: https://everestexecutivelimo.com`,
    `Service: FlightAware tracked luxury airport transfer & corporate black car transportation.`
  ].filter(Boolean).join('\n\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${dtStart}/${dtEnd}`,
    details: fullDescription,
    location: location || 'Harrisburg / PA Regional Airport Transfer',
    sprop: 'website:everestexecutivelimo.com'
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
};

/**
 * Generate RFC 5545 iCalendar (.ics) content for Apple Calendar, Outlook, and mobile devices
 */
export const generateIcsContent = ({
  title = "Everest Executive Limousine Chauffeur Service",
  description = "",
  location = "",
  startDate = "",
  startTime = "",
  durationHours = 2,
  referenceCode = ""
}) => {
  const dtStart = formatCalendarDateTime(startDate, startTime);
  const dtEnd = calculateEndDateTime(startDate, startTime, durationHours);
  const uid = `${Date.now()}-${referenceCode || 'eel'}@everestexecutivelimo.com`;
  const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const cleanText = (str) => (str || '').replace(/\n/g, '\\n').replace(/,/g, '\\,');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Everest Executive Limousine//Executive Chauffeur Dispatch System//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${cleanText(title)}`,
    `DESCRIPTION:${cleanText(`Everest Executive Limousine VIP Transfer\\nReference: ${referenceCode || 'PENDING'}\\n24/7 Dispatch Desk: +1 (717) 555-0199\\n${description}`)}`,
    `LOCATION:${cleanText(location || 'Executive Pickup Location')}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-PT120M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Everest Executive Limousine: Chauffeur staging in 2 hours. FlightAware tracking active.',
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT30M',
    'ACTION:DISPLAY',
    'DESCRIPTION:Everest Executive Limousine: Chauffeur on site with personalized signage.',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
};

/**
 * Trigger direct client-side download of the .ics file
 */
export const downloadIcsFile = (filename, icsContent) => {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename.endsWith('.ics') ? filename : `${filename}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};
