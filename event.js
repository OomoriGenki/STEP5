document.addEventListener('DOMContentLoaded', () => {

    //設問1:入力と表示
    const inputText1 = document.getElementById('inputText1');
    const displayButton = document.getElementById('displayButton');
    const displayArea1 = document.getElementById('displayArea1');

    displayButton.addEventListener('click', () => {
        const text = inputText1.value.trim();
        if (text === '') {
            alert('入力値が空です');
        } else {
            displayArea1.textContent = text;
        }
    });

    //設問2:背景色の変更
    const changeColorButton = document.getElementById('changeColorButton');
    const colors = ['lightblue', 'lightgreen', 'lightcoral'];
    let colorIndex = 0;

    changeColorButton.addEventListener('click', () => {
        document.body.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length;
    });

    //設問3:ハイライトの切り替え
    const togglehightlightButton = document.getElementById('toggleHighlightButton');
    const displayArea2 = document.getElementById('displayArea2');

    togglehightlightButton.addEventListener('click', () => {
        displayArea2.classList.toggle('highlight');
    });

    //設問4,5,6:テーブルへの追加と削除
    const inputText2 = document.getElementById('inputText2');
    const addButton = document.getElementById('addButton');
    const myTable = document.querySelector('#myTable');

    let rowCount = 0;

    addButton.addEventListener('click', () => {
        const text = inputText2.value.trim();
        if (text === '') {
            alert('入力値が空です');
            return;
        }

        //設問6:4件目以降は古いデータを削除
        if (myTable.rows.length >= 3) {
            myTable.deleteRow(0);
        }

        const newRow = myTable.insertRow();
        const cell1 = newRow.insertCell(0);
        const cell2 = newRow.insertCell(1);

        cell1.textContent = text;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = '削除';
        deleteButton.addEventListener('click', () => {
            newRow.remove();
            rowCount--;
            if (rowCount < 3) {
                //設問4b:3回未満になったら「表示」ボタンを再表示
                // displayButton.style.display = 'inline-block ';
            }
        });
        cell2.appendChild(deleteButton);

        rowCount++;

        //設問4b:3回以上の追加後は「表示」ボタンを非表示
        //if (rowCount >= 3) {
        //  displayButton.style.display = 'none';
        //}

        inputText2.value = '';
    });

    //設問7:ループを表示
    for (let i = 1; i <= 5; i++) {
        console.log(`ループ回数: ${i}`);
    }

});
