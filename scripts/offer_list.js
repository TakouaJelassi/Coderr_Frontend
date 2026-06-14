let offerPageLoaded = true;

let currentOfferListFilter = {
  search: "",
  page: 1,
  ordering: "",
  max_delivery_time: "",
};

let currentmaxDeliveryTime = "";

let currentOrdering = "";

async function offerListInit() {
  const urlParams = new URLSearchParams(window.location.search);
  const search = urlParams.get("search");
  if (search) {
    currentOfferListFilter.search = search;
    document.getElementById("offer_list_searchbar").value = search;
  }
  await setCurrentUser();
  setGreetingsSection();
  await setOffersWODetails(currentOfferListFilter);
  renderOfferList();
}

function renderOfferList() {
  let listRef = document.getElementById("offer_list_content");
  listRef.innerHTML =
    getOfferTemplateList(currentOffers) +
    getOfferPagination(
      calculateNumPages(allOffersLength, PAGE_SIZE),
      currentOfferListFilter.page
    );
}

async function goToOfferPage(pageNum) {
  if (pageNum && offerPageLoaded) {
    offerPageLoaded = false;
    currentOfferListFilter.page = pageNum;
  }
  await updateOfferListFilter();
  offerPageLoaded = true;
}

async function updateOfferListFilter() {
  currentOfferListFilter.ordering = currentOrdering;
  await setOffersWODetails(currentOfferListFilter);
  renderOfferList();
}

function offerListAbboardOrdering() {
  offerListDeactivateAllRadio("offer_list_filter_ordering");
  currentOrdering = "";
  updateOfferListFilter();
  closeOpenId("order_filter");
}

async function updateOfferListFilterMaxDeliveryTime() {
  currentOfferListFilter.max_delivery_time = currentmaxDeliveryTime;
  goToOfferPage(1);
}

async function updateOfferListFilterSearch() {
  currentOfferListFilter.search = document.getElementById(
    "offer_list_searchbar"
  ).value;
  goToOfferPage(1);
}

function setGreetingsSection() {
  if (currentUser) {
    let greetingRef = document.getElementById("offer_list_greeting_section");
    greetingRef.classList.remove("d_none");
    let name = currentUser.first_name
      ? currentUser.first_name
      : "@" + currentUser.username;
    greetingRef.innerHTML = getGreetingBoxTemplate(name);
  }
}

function offerListDeactivateAllRadio(id) {
  let element = document.getElementById(id);
  const radioInputs = element.querySelectorAll('input[type="radio"]');
  radioInputs.forEach((element) => {
    if (element) {
      element.checked = false;
    }
  });
}

function offerListAbboardDeliveryTime() {
  offerListDeactivateAllRadio("offer_list_delivery_time_box");
  currentmaxDeliveryTime = "";
  updateOfferListFilterMaxDeliveryTime();
  toggleOpenId("time_filter");
}

function offerListApplyDeliveryTimeFilter() {
  updateOfferListFilterMaxDeliveryTime();
  toggleOpenId("time_filter");
}
