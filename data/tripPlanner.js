// Steps for the Build My Trip planner (components/trip-planner/TripPlanner.jsx), opened from the navbar.
// Edit, reorder or add steps here: { id, title, summaryLabel, options: [string] }.
// No prices or availability are implied; the answers only prefill the Contact page enquiry.

export const tripPlanner = {
  heading: "Let's build",
  accent: "your journey.",
  intro: "Answer a few quick questions and we will prepare your enquiry.",
  steps: [
    {
      id: "destination",
      title: "Preferred destination",
      summaryLabel: "Destination",
      options: ["Uttarakhand", "Himachal Pradesh", "Kashmir", "Ladakh", "Sikkim", "Other", "Not decided yet"],
    },
    {
      id: "style",
      title: "Travel style",
      summaryLabel: "Travel style",
      options: ["Trekking", "Family vacation", "Couple or honeymoon getaway", "Group trip", "Solo travel", "Customized tour"],
    },
    {
      id: "travelers",
      title: "Number of travelers",
      summaryLabel: "Travelers",
      options: ["1 person", "2 people", "3 to 5 people", "6 or more"],
    },
    {
      id: "budget",
      title: "Preferred budget per person",
      summaryLabel: "Budget per person",
      options: ["Under ₹10,000", "₹10,000 to ₹20,000", "₹20,000 to ₹40,000", "Above ₹40,000", "Flexible budget"],
    },
    {
      id: "dates",
      title: "Preferred travel dates",
      summaryLabel: "Travel dates",
      options: ["This month", "Next month", "Within 3 months", "Flexible dates"],
    },
  ],
  summary: {
    title: "Your trip preferences",
    text: "Review your choices below. Sending takes you to our enquiry form with these details filled in, ready for you to check and submit.",
    edit: "Edit Preferences",
    send: "Send Trip Enquiry",
  },
};
