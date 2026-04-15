const insert = document.getElementById('insert');


window.addEventListener('keydown',(e)=>{
    insert.innerHTML = `

    <div>
    <table>
        <tr>
            <th>PressedCode<th>
            <th>itsCode</th>
            <th>NormalCode</th>
        <tr>

        <tr>
            <td>${e.key===' ' ? 'space': e.key}</td>
            <td>${e.keyCode}</td>
            <td>${e.code}</td>
        </tr>
    </table>

    </div>
    
    `;
});