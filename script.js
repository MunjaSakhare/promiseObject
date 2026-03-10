// https://dummyjson.com/recipes

const pr = fetch("https://dummyjson.com/users");
const container = document.querySelector(".container");

pr.then((response) => response.json())
  .then((data) => {
    // console.log("user information", data);

    const userData = data.users
      .map(
        (user) => `
      <div class="card">
        <img src="${user.image}" width="80">
        <div class="card-info">
        <h3 class="h3">${user.firstName} ${user.lastName}</h3>
        <p>Age: ${user.age}</p>
        <p>Email: ${user.email}</p>
        <p>Company: ${user.company.name}</p>
        </div>
      </div>
    `,
      )
      .join("");

    // document.querySelector(".users").innerHTML = userData;
    container.insertAdjacentHTML("beforeend", userData);
  })
  .catch((error) => {
    alert("Data not found..", error);
  });
