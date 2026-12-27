import { differenceInCalendarDays } from 'date-fns';
/** Calendar days, not 24-hour intervals: remains correct across DST and short months. */
export function nextPayday(day: number, now = new Date()) {
  if (!Number.isInteger(day) || day < 1 || day > 31) throw new Error('Invalid payday');
  const at = (month:number)=>new Date(now.getFullYear(),month,Math.min(day,new Date(now.getFullYear(),month+1,0).getDate()));
  const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  let date=at(now.getMonth());
  if(date<=today) date=at(now.getMonth()+1);
  return {date,days:differenceInCalendarDays(date,today)};
}
