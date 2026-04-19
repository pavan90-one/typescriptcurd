const addUsers = async () => {
  console.log("Starting to add 50 users...");
  let successCount = 0;
  for (let i = 1; i <= 50; i++) {
    const user = {
      userName: `User ${i}`,
      userEmail: `user${i}_${Date.now()}@example.com`,
      userPassword: `password${i}`,
      userAge: 20 + (i % 30),
      userAddress: `${i} Main St`
    };
    try {
      const resp = await fetch('http://localhost:3000/api/v1/user/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      });
      if (resp.ok) {
        successCount++;
      } else {
        console.error(`Failed to add user ${i}: `, await resp.text());
      }
    } catch(e) {
      console.error(`Error adding user ${i}: `, e.message);
    }
  }
  console.log(`Finished adding users. Successfully added ${successCount}/50 users.`);
}

addUsers();
