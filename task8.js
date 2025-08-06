const calculateDiscount = (price,customerType,isHoliday)=>{
    const newPrice = price
    if(price < 5000){
        return newPrice;
    }
    else if(price>=5000){
        switch(customerType){
            case "regular":
                if(isHoliday=true){
                    newPrice = 0.9*price;
                    return newPrice;
                }
                else{
                newPrice = 0.95*price;
                return newPrice;
                }
                
                break;
            case "member" :
                if(isHoliday=true){
                    newPrice = 0.9*price;
                    return newPrice;
                }
                else{
                newPrice = 0.85*price;
                return newPrice;
                }
            case "VIP" :
                if(isHoliday=true){
                    newPrice = 0.8*price;
                    return newPrice;
                }
                else{
                newPrice = 0.75*price;
                return newPrice;
                } 
            
        }
    }
}