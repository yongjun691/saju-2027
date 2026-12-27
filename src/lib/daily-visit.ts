export const visitKey="saju.daily-visits.v1";
export function visitDays(raw:string|null,now:number) {
  try {
    const data=JSON.parse(raw||"null");
    if (!Array.isArray(data)) return null;
    const days:number[]=data.filter((day:unknown)=>typeof day==="number" && Number.isInteger(day) && day>now-7 && day<=now);
    return Array.from(new Set(days)).sort((a,b)=>a-b);
  } catch {return null;}
}

// Opens Google Calendar with the same seven reminders. Works where file downloads are blocked, such as in-app browsers.
export function googleCalendarLink(now:number, en:boolean, origin:string) {
  const date=new Date((now+1)*86400000).toISOString().slice(0,10).replaceAll("-","");
  const link=new URL((en?"/en":"")+"/daily",origin);
  link.searchParams.set("lang",en?"en":"ko");
  link.searchParams.set("utm_source","calendar");
  const url=new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action","TEMPLATE");
  url.searchParams.set("text",en?"My daily Saju reading":"오늘의 사주 운세 보기");
  url.searchParams.set("dates",date+"T090000/"+date+"T090500");
  url.searchParams.set("recur","RRULE:FREQ=DAILY;COUNT=7");
  url.searchParams.set("details",link.href);
  return url.href;
}

// Floating local times follow the importing calendar's time zone. No personal details in the event.
export function calendarText(now:number, en:boolean, origin:string, created=new Date()) {
  const date=new Date((now+1)*86400000).toISOString().slice(0,10).replaceAll("-","");
  const stamp=created.toISOString().replace(/[-:]/g,"").slice(0,15)+"Z";
  const title=en?"My daily Saju reading":"오늘의 사주 운세 보기";
  const link=new URL((en?"/en":"")+"/daily",origin);
  link.searchParams.set("lang",en?"en":"ko");
  link.searchParams.set("utm_source","calendar");
  const lines=[
    "BEGIN:VCALENDAR","VERSION:2.0","CALSCALE:GREGORIAN","PRODID:-//Saju2027//Daily//EN",
    "BEGIN:VEVENT","UID:daily-"+date+"-"+(en?"en":"ko")+"@saju2027.com",
    "DTSTAMP:"+stamp,"DTSTART:"+date+"T090000","DTEND:"+date+"T090500",
    "RRULE:FREQ=DAILY;COUNT=7","SUMMARY:"+title,"TRANSP:TRANSPARENT",
    "URL:"+link.href,"DESCRIPTION:"+link.href,
    "BEGIN:VALARM","TRIGGER:PT0M","ACTION:DISPLAY","DESCRIPTION:"+title,"END:VALARM",
    "END:VEVENT","END:VCALENDAR"
  ];
  return lines.map(line=>line.replace(/(.{72})(?=.)/g,"$1\r\n ")).join("\r\n")+"\r\n";
}
