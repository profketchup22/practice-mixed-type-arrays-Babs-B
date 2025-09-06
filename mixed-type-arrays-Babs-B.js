// Mixed Type Arrays Practice

// Task 1: Create the Profile
let userProfile = [
  "sarjenka5000", // User name
  132, // Age
  "Online", // Subscription status
  "Gorgax547", // User's location
  ["Skipping-rocks", "Dancing", "Family Time"] // Hobbies array
];
// Task 2: Access and Log Profile Details
console.log("User Name:", userProfile[0]); // Accessing the user's name
console.log("Second Hobby:", userProfile[4][1]); // Accessing the second hobby

// Task 3: Modify the Profile
userProfile[1] = 133; // Update age
userProfile[4].push("Painting"); // Add new hobby

// Task 4: Display the Updated Profile
console.log("Updated User Profile:", userProfile); // Log the entire updated profile
