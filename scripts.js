let count = 0;

document.getElementById('lform').addEventListener('click', (e) => {
    if (e.target.id === 'no') {
        switch (count) {
            case 0:
                document.getElementById('lform').innerHTML = '<h2>PLEASE NO</h2><img src="assets/no1.png" alt="noooo" id="pic"> <p>PLEASE PLEASE PLEASE JUST SAY YES</p> <button id="yes" type="button">PLEASE</button><button id="no" type="button">DONT</button>';
                break;
            case 10:
                document.getElementById('lform').innerHTML = '<h2>OKAY OKAY I GET IT</h2> <button id="next" type="button">next</button>';
                break;
            default:
                if (count % 2 === 0) {
                    document.getElementById('lform').innerHTML = '<h2>STILL NO?</h2> <img src="assets/no1.png" alt="noooo" id="pic"> <button id="yes" type="button">PLEASE</button><button id="no" type="button">NO</button>';
                } else {
                    document.getElementById('lform').innerHTML = '<h2>PLEASE RECONSIDER</h2> <img src="assets/no1.png" alt="noooo" id="pic"> <button id="yes" type="button">PLEASE</button><button id="no" type="button">NO</button>';
                }
                break;
        }
        count = count + 1;
    }

    if (e.target.id === 'yes') {
        if (count === 0) {
            document.getElementById('lform').innerHTML = '<h2>YAYAYAYAYAY</h2><img src="assets/forme.png" alt="yay" id="pic"> <p>REALLY????? YOU WOULD DO THAT FOR ME</p>';
        } else {
            document.getElementById('lform').innerHTML = '<h2>FINALLY HEAVEN AT LAST</h2><img src="assets/canvas.png" alt="yay" id="pic"><p>glad you reconsidered</p>';
        }
    }

    if (e.target.id === 'next') {
        bear();
    }
});

function bear() {
    document.getElementById('lform').innerHTML = '<h2>YOU LEAVE ME NO CHOICE</h2> <img src="assets/willow.webp" alt="bear"> <p>I WISH YOU SAY YES</p> <button id="break" type="button">*Watch it break*</button>';

    document.getElementById('break').addEventListener('click', () => {
        document.getElementById('lform').innerHTML = '<h2>There is no other way</h2><button id="forced" type="button">YES</button>';

        document.getElementById('forced').addEventListener('click', () => {
            document.getElementById('lform').innerHTML = '<h2>IT DIDNT HAVE TO END THIS WAY</h2> <p>but im doing this because i love you</p>';
        });
    });
}