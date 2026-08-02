const menu = [
    {
      id: 1,
      title: "Cheese Omelet",
      category: "breakfast",
      price: 120.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKlMY3fw40kwiNHLGhb9DbZ0CQfv8qvjoqXCeol-ouKQ8CaTyhFw39X8FZ&s=10",
      desc: `Three eggs cooked with melted cheddar cheese. `,
      rating: "★★★☆☆",
    },
    {
      id: 2,
      title: "Pancakes with Honey",
      category: "breakfast",
      price: 110.00,
      img: "https://brokenovenbaking.com/wp-content/uploads/2023/01/cinnamon-honey-pancakes-8-1.jpg",
      desc: `Fluffy pancakes served with fresh honey and butter.`,
      rating: "★★★★☆",
    },
    {
      id: 3,
      title: "Mushroom Soup",
      category: "soup",
      price: 60.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrCYObMGuoe4lNASxQnCcDJxhIAa_GUglssbP7VM2FHQ&s=10",
      desc: `Rich and creamy mushroom soup with herb`,
      rating: "★★☆☆☆",
    },
    {
      id: 4,
      title: "Chicken Soup",
      category: "soup",
      price: 70.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTiKsh8nyJaoFZ9RxSNgf_IcyWTd9reNpazfZsLBpvA&s=10",
      desc: `Diced chicken and cream served with a lemon wedge, croutons, and some chopped Parsely.`,
      rating: "★★★★☆",
    },
    {
      id: 5,
      title: "Beef Burger",
      category: "lunch",
      price: 150.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfRys7kwHAipkBzx-FWSg2mVnZWw8y5rKz9au4QkiJxg&s=10",
      desc: `Grilled beef patty with cheese, lettuce, tomato, and fries. `,
      rating: "★★★★★",
    },
    {
      id: 6,
      title: "Chicken Alfredo Pasta",
      category: "lunch",
      price: 190,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHTnTMcV4EwuzKZdxHMg9RT8a_iD0s4emLQEZudcjGnA&s=10",
      desc: `Creamy Alfredo pasta with grilled chicken and parmesan cheese.`,
      rating: "★★★☆☆",
    },
    {
      id: 7,
      title: "Margherita Pizza",
      category: "lunch",
      price: 195.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcXBHXYTwnhMHWgjVI2Ke0ob_aRI-yH55TcCMI-j2cXA&s=10",
      desc: `Classic pizza topped with mozzarella cheese and tomato sauce.`,
      rating: "★★☆☆☆",
    },
    {
      id: 8,
      title: "Chocolate Cake",
      category: "desserts",
      price: 85.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1_IBhkpqoCy5ack7BswigDcPymNT6atAw2fpp1tqrFg&s=10",
      desc: `Rich chocolate cake with smooth chocolate frosting.`,
      rating: "★★★★☆",
    },
    {
      id: 9,
      title: "Lotus French Toast",
      category: "desserts",
      price: 70.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2D9_Ihpul4H173Lc_qqLMJADc7yuEJYv00cW38E3Gqw&s=10",
      desc: `Lotus biscuit spread on French toast topped with vanilla ice cream`,
      rating: "★★★☆☆"
    },
    {
      id: 10,
      title: "Tea",
      category: "Drinks",
      price: 30.00,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpmBn3HOETxUkt7sok5ilHI9suw3M4NcaE_HO8qgnjCA&s",
      desc: `Refreshing imported Tea with mint leaves, served with sugar to your taste.`,
      rating: "★★★★☆",
    },
    {
        id: 11,
        title: "Cappuccino",
        category: "Drinks",
        price: 45.00,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDZH3TuE06KNostLE_VvxMAPcgB_dIir5tfvLUEp0Uhg&s=10",
        desc: `Espresso with steamed milk and rich foam.`,
        rating: "★★★★★",
      },
      {
        id: 12,
        title: "Water",
        category: "Drinks",
        price: 15.00,
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ10ILC1SVbyE5qPGE5_zBgbtwroEY3ppvhv2cCPe-A7Q&s=10",
        desc: `Refreshing coldwater from our elite sources. Tip: ask for a lemon wedge and a mint leaf for extra freshness and a good detox!`,
        rating: "☆☆☆☆☆",
      },
  ];


//DOMContentLoaded .
  const secctionsCenter = document.querySelector(".section-center");
  const btnCountaner = document.querySelector(".btn-container");
  window.addEventListener("DOMContentLoaded",function(){
    displayMenuItems(menu);
    displayMenuButtons();
  })
  //map that displays all items of the menu
  function displayMenuItems(menuItems){
    let displayMenu = menuItems.map(function(item){
      return `
      <article class="menu-item">
      <img src="${item.img}" alt="${item.title}" class="photo"/>
      <div class="item-info">
      <header>
      <h4>${item.title}</h4>
      <h4 class="price">${item.price} LE</h4>
    </header>
    <p class="item-text">${item.desc}</p>
    <p class="rating">${item.rating}</p>
    </div>
    </article>
`;
    });
    displayMenu = displayMenu.join("");
    secctionsCenter.innerHTML = displayMenu;
  }

  //Reduce used to filter the items in the menu with respect to their categories
  function displayMenuButtons() {
    const categories = menu.reduce(
      function (values, item) {
        if (!values.includes(item.category)) {
          values.push(item.category);
        }
        return values;
      },
      ["all"]
    );
    const categoryBtns = categories
  .map(function (category) {
    return `
      <button type="button" class="filter-btn" data-id="${category}">
        ${category}
      </button>
    `;
  })
  .join("");

    btnCountaner.innerHTML=categoryBtns;
    const filterbtns = btnCountaner.querySelectorAll(".filter-btn");
    console.log(filterbtns);

    filterbtns.forEach(function(btn){
      btn.addEventListener("click",function(e){
        const category = e.currentTarget.dataset.id;
        const menuCategory= menu.filter(function(menuItem){
          if (menuItem.category === category){
            return menuItem;
          }
        });
        if (category ==="all"){
          displayMenuItems(menu);
        }else{
          displayMenuItems(menuCategory);
        }
      });
    });
   //
 
   

  }