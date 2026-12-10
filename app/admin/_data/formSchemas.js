// Field definitions for the admin dialogs (AdminForm) that are also used by the server to validate
// requests (lib/content/collections.js). Plain data only, importable by server and client code.

export const reviewStatuses = ["Pending", "Approved", "Rejected"];
export const teamStatuses = ["Active", "Hidden"];
export const enquiryStatuses = ["New", "Contacted", "Converted", "Closed"];

export const reviewFields = [
  { name: "author", label: "Reviewer name", type: "text", required: true },
  { name: "trip", label: "Trip or trek", type: "text", placeholder: "e.g. Kedarkantha Trek" },
  { name: "rating", label: "Rating", type: "select", options: ["5", "4", "3", "2", "1"] },
  { name: "date", label: "Review date", type: "date" },
  { name: "text", label: "Review", type: "textarea", required: true },
  { name: "status", label: "Status", type: "select", options: reviewStatuses, required: true },
];

export const teamFields = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "designation", label: "Designation", type: "text", required: true, placeholder: "e.g. Senior Trek Leader" },
  { name: "experience", label: "Experience", type: "text", placeholder: "e.g. 6 years" },
  { name: "status", label: "Visibility", type: "select", options: teamStatuses, required: true },
  { name: "biography", label: "Biography", type: "textarea", required: true },
  { name: "photo", label: "Photograph", type: "image", help: "A clear portrait, ideally 4:5. Use real photos of the person, shared with permission." },
];

export const mediaFields = [
  { name: "name", label: "File name", type: "text", required: true },
  { name: "alt", label: "Image description (alt text)", type: "textarea", help: "Describe the photo for screen readers and search engines." },
];
