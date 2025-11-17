const {hash} = window.location;

const message = atob(hash.replace("#",""));

if(message){
    document.querySelector('#message-form').classList.add('hide');
    document.querySelector('#show-message').classList.remove('hide');
    document.querySelector('h1').innerHTML = message
}

document.querySelector('form').addEventListener('submit',(e)=>{
    e.preventDefault();

    document.querySelector('#message-form').classList.add('hide');
    document.querySelector('#link-form').classList.remove('hide')

    const input = document.querySelector('#message');
    input.focus();
    const encrypted = btoa(input.value);

    const linkInp = document.querySelector('#link-input')
    linkInp.value = `${window.location}#${encrypted}`;
    linkInp.select();
    console.log(encrypted);
})