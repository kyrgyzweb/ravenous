import Business from "../Business/Business";

function BusinessList() {
    const businesses = [
        'Arslan Restaurant',
        'Bishkek Cafe',
        'Osh Kitchen',
        'Nomad Restaurant',
        'Issyk-Kul Grill',
        'Naryn House'
    ];
    return <div>
        {businesses.map(business => <Business key={business} />)}
    </div>
    
}

export default BusinessList;