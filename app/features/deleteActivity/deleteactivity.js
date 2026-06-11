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