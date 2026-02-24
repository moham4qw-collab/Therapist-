function showRegister(){

document.getElementById("content").innerHTML =

`
<h2>Create Account</h2>
<input placeholder="Username"><br><br>
<input placeholder="Password" type="password"><br><br>
<button onclick="alert('Account created')">Register</button>
`;

}

function showLogin(){

document.getElementById("content").innerHTML =

`
<h2>Login</h2>
<input placeholder="Username"><br><br>
<input placeholder="Password" type="password"><br><br>
<button onclick="alert('Login success')">Login</button>
`;

}

function showBooking(){

document.getElementById("content").innerHTML =

`
<h2>Book Appointment</h2>
<select>
<option>Back Pain</option>
<option>Sports Injury</option>
<option>Neuro Rehab</option>
</select>
<br><br>
<button onclick="alert('Appointment booked')">Confirm</button>
`;

}

function openReference(){

window.open("https://www.physio-pedia.com","_blank");

}