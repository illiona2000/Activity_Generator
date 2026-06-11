function displayActivities() {
  fetch('/japi/activities')
    .then(response => response.json())
    .then(activities => {
      const activityList = document.getElementById('activityList');
      activityList.innerHTML = '';

      activities.forEach(activity => {
        const listItem = document.createElement('li');
        listItem.className = 'list-group-item';
        listItem.innerHTML = `
          <strong>${activity.activity}</strong>
          <button onclick="editActivity(${activity.id})">Edit</button>
          <button onclick="deleteActivity(${activity.id})">Delete</button>
        `;
        activityList.appendChild(listItem);
      });
    })
    .catch(error => {
      console.error('Error loading activities:', error);
    });
}

window.addEventListener('DOMContentLoaded', displayActivities);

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

//function to delete an activity
function deleteActivity(id) {
  if (confirm('Are you sure you want to delete this activity?')) {
    fetch(`/japi/activities/${id}`, {
      method: 'DELETE'
    })
    .then(response => {
      if (response.ok) {
        alert('Activity deleted successfully.');
        displayActivities(); // Refresh the activity list after deletion
      } else {
        alert('An error occurred while deleting the activity.');
      }
    })
    .catch(error => {
      console.error('Error deleting activity:', error);
      alert('An error occurred while deleting the activity.');
    });
  }
}