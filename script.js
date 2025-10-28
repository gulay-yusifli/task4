const getUserData= async()=> {
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        const users = await res.json();

        users.forEach(user => {
            const card=document.createElement("div");
            card.classList.add("card", "bg-white", "p-4", "rounded-lg", "shadow-lg");

            card.innerHTML=`
            <h2 class="text-xl font-semibold">${user.name}<h2>
            <p class="text-gray-700">${user.e}<p>
            <a href="http://www.example.com/${user.id}" class="text-blue-500 hover:underline"</a>`

            document.getElementById("cards-container").append(card);
        });
    } catch(error){
        console.error(error);
    };
}
getUserData();