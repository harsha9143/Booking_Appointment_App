window.addEventListener("DOMContentLoaded", initialize());

async function initialize() {
  const bookings = await fetch("http://localhost:4000/book/data");

  const bookings2 = await bookings.json();

  const data = bookings2.data;

  console.log(data);

  for (let i = 0; i < data.length; i++) {
    display(data[i]);
  }
}

function display(data) {
  let ul = document.getElementById("bookings");

  let li = document.createElement("li");
  li.id = data.id;

  li.textContent = `${data.username} - ${data.email} - ${data.phone} - `;
  let del = document.createElement("button");
  del.textContent = "delete";

  // let edit = document.createElement("button");
  // edit.textContent = "edit";

  //li.appendChild(edit);
  li.appendChild(del);

  ul.appendChild(li);

  //edit.addEventListener("click", editBooking(data));
  del.addEventListener("click", () => deleteBooking(li, data.id));
}

async function deleteBooking(li, id) {
  li.remove();

  try {
    const res = await fetch(`http://localhost:4000/book/data/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      console.log("Deletion failed");
    }

    console.log("Deleted Successfully");
  } catch (error) {
    console.log("deletion failed");
  }
}
