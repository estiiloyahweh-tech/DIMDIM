const products = [
 {id:1,name:'Conjunto Sol',desc:'Conforto para brincar',price:89.90,color:'#ff2f91',tag:'NOVIDADE',mark:'SOL'},
 {id:2,name:'Camiseta Onda',desc:'Leve e cheia de cor',price:49.90,color:'#145cff',tag:'QUERIDINHO',mark:'ONDA'},
 {id:3,name:'Conjunto Pula',desc:'Movimento sem parar',price:99.90,color:'#00c875',tag:'DESTAQUE',mark:'PULA'},
 {id:4,name:'Short Laranja',desc:'Para todos os passeios',price:54.90,color:'#ff6a00',tag:'NOVIDADE',mark:'HEY'},
 {id:5,name:'Camiseta Nuvem',desc:'Básico nada básico',price:44.90,color:'#8c72ed',tag:'CONFORTO',mark:'WOW'},
 {id:6,name:'Conjunto Festa',desc:'Pronto para se divertir',price:109.90,color:'#f2bd35',tag:'ESPECIAL',mark:'OPA'}
];
const cart = [];
const money = value => value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const grid = document.querySelector('#product-grid');
grid.innerHTML = products.map(p=>`<article class="product-card"><div class="product-art" style="background:${p.color}"><small>${p.tag}</small><span>${p.mark}</span></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.desc}</p><strong>${money(p.price)}</strong></div><button class="add-button" data-add="${p.id}" aria-label="Adicionar ${p.name}">+</button></div></article>`).join('');
function renderCart(){
 const count=cart.reduce((sum,item)=>sum+item.qty,0);
 const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0);
 document.querySelector('#cart-count').textContent=count;
 document.querySelector('#cart-total').textContent=money(total);
 const container=document.querySelector('#cart-items');
 container.innerHTML=cart.length?cart.map(item=>`<div class="cart-line"><span>${item.name} × ${item.qty}</span><strong>${money(item.price*item.qty)}</strong><button data-remove="${item.id}" aria-label="Remover ${item.name}">Remover</button></div>`).join(''):'<p class="empty-cart">Sua sacola está esperando por novidades!</p>';
}
grid.addEventListener('click',e=>{const button=e.target.closest('[data-add]');if(!button)return;const product=products.find(p=>p.id===Number(button.dataset.add));const existing=cart.find(i=>i.id===product.id);if(existing)existing.qty++;else cart.push({...product,qty:1});renderCart();openCart();});
document.querySelector('#cart-items').addEventListener('click',e=>{const button=e.target.closest('[data-remove]');if(!button)return;const index=cart.findIndex(i=>i.id===Number(button.dataset.remove));if(index>=0)cart.splice(index,1);renderCart();});
const drawer=document.querySelector('#cart-drawer'),backdrop=document.querySelector('#backdrop');
function openCart(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');backdrop.hidden=false}
function closeCart(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');backdrop.hidden=true}
document.querySelector('#open-cart').addEventListener('click',openCart);
document.querySelector('#close-cart').addEventListener('click',closeCart);
backdrop.addEventListener('click',closeCart);
const dialog=document.querySelector('#checkout-dialog');
document.querySelector('#checkout').addEventListener('click',()=>{if(!cart.length){alert('Adicione pelo menos um produto à sacola.');return}dialog.showModal();});
document.querySelector('#checkout-form').addEventListener('submit',e=>{e.preventDefault();alert('Este é um protótipo. Para receber pedidos e cobrar por Pix ou cartão, ainda precisamos conectar o back-end e o gateway de pagamento.');dialog.close();});
