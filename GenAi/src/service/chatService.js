export const getChatbotResponse = async (message) => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    const text = message.toLowerCase(); // Convert to lowercase for case-insensitive matching
    const match = data.find((user) => 
      user.name.toLowerCase().includes(text) || // Case-insensitive search in name, username, email, and company name
      user.username.toLowerCase().includes(text) || // Case-insensitive search in username
      user.email.toLowerCase().includes(text) || // Case-insensitive search in email
      user.company.name.toLowerCase().includes(text) // Case-insensitive search in company name
    );
    if (match) {
      return `${match.name}
       Username: ${match.username},
       Company: ${match.company.name},
       Email: ${match.email},
       Phone: ${match.phone},
       Website: ${match.website},
       Address: ${match.address.street}, ${match.address.suite}, ${match.address.city}, ${match.address.zipcode}`;
    }
    return "No result found. Try words like Bret, Antonette, Samantha...";
  } catch {
    return "Error fetching data!";
  }
};