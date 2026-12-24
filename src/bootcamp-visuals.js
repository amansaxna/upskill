// The overview widgets keep their own review state. Stage evidence is managed
// by bootcamp.js and bootcamp-scroll.js.
import { mountCalendar } from './boot-calendar.js?v=compact-9';
import { mountRoad } from './roadmap-road.js?v=compact-9';

const calendar = document.getElementById('boot-calendar');
const road = document.getElementById('roadmap-road');
if (calendar) mountCalendar(calendar);
if (road) mountRoad(road);
