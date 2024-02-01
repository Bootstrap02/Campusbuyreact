const universities = localStorage.getItem('university');
const universityValue = universities ? universities.value : 'University of Benin, Benin-city';


export const Products = [
{
    _id: 'ghbhg66t88',
    title: 'XIAOMI Redmi',
    price: 55000,
    brand: 'XIAOMI',
    color: 'Black',
    description: 'XIAOMI Redmi 12C 6.71" 3GB RAM/64GB ROM Android 12 - Graphite Grey',
    location: 'Unilag Main Gate',
    stock: 10,
    person: 'store',
    condition: 'New',
    age: '',
    fault: 'None',
    posted: '1 day ago',
    image_1: 'https://res.cloudinary.com/dneejvhch/image/upload/v1698058939/Design_Portfolio/app1splashscreen_kz1sij.png',
    image_2: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701676455/Campusbuy/1_g9yf9o.jpg',
    image_3: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701676455/Campusbuy/1_1_fjtmzn.jpg',
    details: 'Brand new phone with 1 year warranty',
},

{
    _id: '09878ygjkk',
    title: 'IPhone XS',
    price: 195000,
    brand: 'Apple',
    color: 'Gold',
    description: 'Apple iPhone XS 64 GB Black',
    location: 'Lasu Auditorium',
    stock: 1,
    person: 'individual',
    condition: 'Used',
    age: '1 Year',
    fault: 'None',
    posted: '2 hours ago',
    image_1: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701676466/Campusbuy/105030016_MTEyNS0xNTAwLTdhOTUzNDZkYTA_kgc4ov.webp',
    image_2: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701676471/Campusbuy/105030020_MTEyNS0xNTAwLTg5M2VhYWFhZTg_gj9utg.webp',
    image_3: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701424576/Campusbuy/137653049_MTUwMC0yMDAwLWU3ODRiYjcwYzI_ukbeun.webp',
    details: 'Fairly used phone with 6 months warranty',
},

{
    _id: 'dddddede22',
    title: 'Toshiba Satellite X-500',
    price: 225000,
    brand: 'Toshiba',
    color: 'Asphalt Black',
    description: 'Toshiba Satellite X-500 15.6" 4GB RAM/500GB HDD Intel Core i7 - Black',
    location: 'YabaTech Main Hostel',
    stock: 2,
    person: 'individual',
    condition: 'Used',
    age: '6 months',
    fault: 'None',
    posted: '2 weeks ago',
    image_1: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701426246/Campusbuy/lenovo-laptops-thinkbook-16-gen-4-intel-hero_tngndc.webp',
    image_2: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701676456/Campusbuy/44303277_20200504-173441_1_1500x1125_judbbl.webp',
    image_3: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701676455/Campusbuy/44303267_20200504-173416_1_1500x1125_jamstg.webp',
    details: 'Healthy Toshiba laptop with 6 months warranty',
},

{
    _id: 'ddfffede22',
    title: 'Elepaq X3kv 500 Generator',
    price: 260000,
    brand: 'Elepaq',
    color: 'Crimson Red',
    description: 'Maxi Portable Elepaq X3kv Key Start Generator (4.8kva)',
    location: 'Uniport  Anglican Chapel Auditorium',
    stock: 1,
    person: 'individual',
    condition: 'Used',
    age: '8 months',
    fault: 'None',
    posted: '2 days ago',
    
    image_1: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701686120/Campusbuy/127026138_MTUwMC0xNTAwLTlhNjcyMDQxNjctMQ_voap36.webp',
    image_2: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701686120/Campusbuy/117743820_ODEwLTEwODAtNDZkMmU5NmRjNw_qis1xp.webp',
    image_3: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701424576/Campusbuy/80472425_MTM2NS0xNTAwLWNkNmMxMGRiZWUtMQ_jy1xxw.webp',
    details: 'Belgium used Elepaq Generator with solid engine and 6 months warranty',
},

{
    _id: 'ddfffese11',
    title: 'Hisense Single Door Refridgerator RS20S',
    price: 240000,
    brand: 'Hisense',
    color: 'Silver',
    description: 'Modern Hisense `150 litres Single Door Refridgerator RS20S',
    location: 'Auchi Ploytechnic  Anglican Chapel Auditorium',
    stock: 1,
    person: 'individual',
    condition: 'New',
    age: '',
    fault: 'None',
    posted: '3 weeks ago',
    
    image_1: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701686384/Campusbuy/118707172_MTEyNS0xNTAwLTVjYmJkNDk0MGM_nio3ii.webp',
    image_2: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701686384/Campusbuy/118707032_NzIxLTEyODAtOGUwN2VhOWNjMw_cvis7e.webp',
    image_3: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701686308/Campusbuy/75882006_ODA4LTEwODAtMDczOWNkYmI5Ny0z_b7gwis.webp',
    details: 'Brand New  Hisesnse 150 litres Freezer with 8 months warranty',
},



]

export const Mobile = [
    {
        title: 'Apartment',
        image: 'https://res.cloudinary.com/dneejvhch/image/upload/v1697455063/Isioma_project/work/houseBA_vlm1yz.jpg',
        API:    'https://campusbuy.onrender.com/getproducts?',
    },
    
    {
        title: 'Cars',
        image: 'https://res.cloudinary.com/dneejvhch/image/upload/v1697455235/Isioma_project/work/houseX_cfyuwm.jpg',
        API:    'https://campusbuy.onrender.com/getproducts?',
    },
    {
        title: 'Roommates',
        image: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701853272/Campusbuy/how-to-find-a-roommate_cvmgz7.png',
        API:    'https://campusbuy.onrender.com/getproducts?',
    },
    {
        title: 'Furnitures',
        image: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701887451/Campusbuy/modern-bedframe-6x6ft-36680873148659_govqml.webp',
        API:    'https://campusbuy.onrender.com/getproducts?',
    },
    {
        title: 'Tutorials',
        image: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701853271/Campusbuy/seminar_IMG_1950-scaled_4x3-1024x768_uy8emd.jpg',
        API:    'https://campusbuy.onrender.com/getproducts?',
    },
    {
        title: 'Services',
        image: 'https://res.cloudinary.com/dneejvhch/image/upload/v1701939750/Campusbuy/managed_services_pgouga.jpg',
        API:    'https://campusbuy.onrender.com/getproducts?',
    },
];