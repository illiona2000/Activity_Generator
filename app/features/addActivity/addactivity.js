//function to add an activity to the database
async function addActivity(name) {
  try {
    const response = await fetch('/japi/activities', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ activity: name })
    });

    if (response.ok) {
      alert('Activity added successfully!');
    } else {
      alert('Failed to add activity.');
    }
  } catch (error) {
    console.error('Error adding activity:', error);
    alert('An error occurred while adding the activity.');
  }

}


//attach event listener to the form outside the addactivity function 
document.getElementById('add-activity-form').addEventListener('submit', async (event) => {
  event.preventDefault(); // Prevent the default form submission behavior

  const activityElement = document.getElementById('activity');

  const activity=activityElement.value;

  await addActivity(activity);

});
