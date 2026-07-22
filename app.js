// Task 4 — JavaScript Data, Functions & Console

// 1. Constants Defined
const TODAY = new Date();
const MS_IN_A_DAY = 1000 * 60 * 60 * 24;

// 2. Parallel Arrays (4 items each)
const courseNames = [
  "Web Development Fundamentals",
  "JavaScript Masterclass",
  "Advanced UI Frameworks",
  "Fullstack Node.js Bootcamp"
];

const courseStatuses = [
  "Open Now",
  "Open Soon",
  "Closed",
  "Open Now"
];

const courseLaunchDates = [
  "2026-07-22",
  "2026-08-01",
  "2026-07-17",
  "2026-08-06"
];

// 3. daysLeft() Function
function daysLeft(isoDateString) {
  const targetDate = new Date(isoDateString);
  const diffTime = targetDate.getTime() - TODAY.getTime();
  const diffDays = Math.ceil(diffTime / MS_IN_A_DAY);
  return diffDays;
}

// 4. daysLabel() Function
function daysLabel(days) {
  if (days > 0) {
    return `${days} days left`;
  } else if (days === 0) {
    return "Launching today";
  } else {
    return `Already launched ${Math.abs(days)} days ago`;
  }
}

// 5. filterByStatus() Function
function filterByStatus(statusString) {
  const matchingCourses = [];
  for (let i = 0; i < courseStatuses.length; i++) {
    if (courseStatuses[i] === statusString) {
      matchingCourses.push(courseNames[i]);
    }
  }
  return matchingCourses;
}

// 6. Loop All Courses Console Output
console.log("=== COURSE LISTINGS STATUS ===");
for (let i = 0; i < courseNames.length; i++) {
  const days = daysLeft(courseLaunchDates[i]);
  const label = daysLabel(days);
  
  console.log(`Course: ${courseNames[i]}`);
  console.log(`Status: ${courseStatuses[i]}`);
  console.log(`Timeline: ${label}`);
  console.log("--------------------------------");
}