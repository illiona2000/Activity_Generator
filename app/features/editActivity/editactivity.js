//function to edit activity

function editActivity(id) {
  const newName = prompt('Enter the new name for the activity:');

  const activity = {
  activity: newName
  };

  fetch(`/japi/activities/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(activity)
  })
  .then(response => response.text())
  .then(data => {
    alert(data);
    displayActivities(); // Refresh the activity list after editing
  })
  .catch(error => {
    console.error('Error editing activity:', error);
    alert('An error occurred while editing the activity.');
  });
}