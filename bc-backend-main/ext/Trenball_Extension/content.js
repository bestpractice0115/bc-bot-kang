console.log("content.js loaded");

const inputElSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[2]/div/div[1]/div/div[1]/div[2]/div[1]/input'

const buttonUpSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[2]/div/div[1]/div/div[1]/div[2]/div[1]/div[2]/button[2]'

const buttonDownSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[2]/div/div[1]/div/div[1]/div[2]/div[1]/div[2]/button[1]'

const button2XBetSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[2]/div/div[1]/div/div[2]/div/div[3]/div/button'

const button1XBetSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[2]/div/div[1]/div/div[2]/div/div[2]/div/button'


const hashElSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[1]/div[2]/div/div[2]/div[2]/div/div/div[2]/div[1]/div[3]'

const historyElSelector = '/html/body/div[1]/div/div/div[1]/div[1]/div/div/div[1]/div/div/div[2]/div[1]/div[1]/div/div[1]/div/div[2]/div'

const getElement = (selector) => {
    return document.evaluate(selector, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue
}


const betting2x = (json) => {

    console.log('BETTING 2X Called', json)
    const invest = json.invest;

    if (invest == 0) return;

    let currentInvestEl = getElement(inputElSelector);

    if (currentInvestEl == undefined || currentInvestEl == null) {
        console.log("ERROR INVEST ELEMENT")
        return;
    }


    let currentValue = parseFloat(currentInvestEl.value);

    if (currentValue == 0) return;

    const downButton = getElement(buttonDownSelector);
    const upButton = getElement(buttonUpSelector);

    let button = downButton;


    let isUp = true;
    if (currentValue > invest) {
        isUp = false;
        button = downButton;
    } else if (currentValue < invest) {
        isUp = true;
        button = upButton;
    } else {
        const betButton = getElement(button2XBetSelector);
        betButton.click();
        return
    }


    const handler = setInterval(() => {
        let currentInvestEl = getElement(inputElSelector);

        if (currentInvestEl == undefined || currentInvestEl == null) {
            clearInterval(handler);
            return;
        }
        let currentValue = parseFloat(currentInvestEl.value);

        if (isUp) {
            if (currentValue >= invest) {
                clearInterval(handler);
                const betButton = getElement(button2XBetSelector);
                betButton.click();
                return;
            }
        } else {
            if (currentValue <= invest) {
                clearInterval(handler);
                button = getElement(button2XBetSelector);
                button.click();
                return;
            }
        }

        button.click();
    })
}

const betting1x = (json) => {
    const invest = json.invest;

    console.log('BETTING 1X Called', json)

    if (invest == 0) return;

    let currentInvestEl = getElement(inputElSelector);

    if (currentInvestEl == undefined || currentInvestEl == null) {
        return;
    }

    let currentValue = parseFloat(currentInvestEl.value);

    if (currentValue == 0) return;

    const downButton = getElement(buttonDownSelector);
    const upButton = getElement(buttonUpSelector);

    let button = downButton;

    currentInvestEl.value = invest;    
    button = getElement(button1XBetSelector);
    button.click();

    return;


    let isUp = true;
    if (currentValue > invest) {
        isUp = false;
        button = downButton;
    } else if (currentValue < invest) {
        isUp = true;
        button = upButton;
    } else {
        button = getElement(button1XBetSelector);
        console.log('1xbetbutton', button);
        button.click();
        return;
    }


    const handler = setInterval(() => {
        let currentInvestEl = getElement(inputElSelector);

        if (currentInvestEl == undefined || currentInvestEl == null) {
            clearInterval(handler);
            return;
        }
        let currentValue = parseFloat(currentInvestEl.value);

        console.log(currentValue, invest);
        if (isUp) {
            if (currentValue >= invest) {
                clearInterval(handler);
                button = getElement(button1XBetSelector);
                button.click();
                return;
            }
        } else {
            if (currentValue <= invest) {
                clearInterval(handler);
                button = getElement(button1XBetSelector);
                button.click();
                return;
            }
        }

        button.click();
    })
}

const up2x = () => {
    const button = getElement(buttonUpSelector);
    button && button.click();
}

const down2x = () => {
    const button = getElement(buttonDownSelector);
    button && button.click();
}

const hidden = () => {
    const body = document.querySelector('body');
    body.style.opacity = json.opacity;
}


const betting = (json) => {
    const invest = json.invest;

    console.log('BETTING 1X Called', json)

    if (invest == 0) return;

    let currentInvestEl = getElement(inputElSelector);

    if (currentInvestEl == undefined || currentInvestEl == null) {
        return;
    }

    currentInvestEl.value = invest;    

    if(json.command == 'betting2x') {
        button = getElement(button2XBetSelector);
    } else if(json.command == 'betting1x') {
        button = getElement(button1XBetSelector);
    }
    button.click();
}

let lastHash = null
let isClickedHistory = false

function checkHash() {
    let historyButtonEl = getElement(historyElSelector)

    if (historyButtonEl && isClickedHistory == false) {
        historyButtonEl.click()
        isClickedHistory = true
    }
    var hashEl = getElement(hashElSelector);

    const hash = hashEl ? hashEl.textContent : null;

    if (hash == lastHash) {
        return;
    }

    lastHash = hash

    let currentInvestEl = getElement(inputElSelector);

    if (currentInvestEl == undefined || currentInvestEl == null) {
        console.log("ERROR INVEST ELEMENT");
        // clearInterval(handler);
        return;
    }
    let currentValue = parseFloat(currentInvestEl.value);

    try {
        console.log("Extension ID:", chrome.runtime?.id);
        chrome.runtime.sendMessage({
            action: "sendToServer",
            data: {
                command: 'classic-current'
                , hash
                , payload: hash
                , score: 0
                , amount: currentValue
            }
        });
    } catch(err) {
        console.log('Error sending message to server:', err);
    }

}


setInterval(checkHash, 10);
    
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "serverMessage") {
        const json = JSON.parse(message.data);
        console.log(json);
        if (json.command == 'betting2x' || json.command == 'betting1x') {
            betting(json);
        } else if (json.command == 'up2x') {
            up2x(json)
        } else if (json.command == 'down2x') {
            down2x(json)
        } else if (json.command == 'hidden') {
            hidden(json)
        }
        sendResponse({ success: true });
    }

    return true;

});