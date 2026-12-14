
function Display(iNo)
{
   let iDigit = 0;

    while(iNo = 0)                  // till iNo  is not zero the loop if going 
    {
        iDigit = iNo % 10;          // iDigit is equal to iNo divide by 10
        console.log("%d\n",iDigit); // the iDigit is printed 
        iNo = Math.trunc(iNo/10);   //iNo = iNo / 10;       
        // the ino is divide 10
    }
    return iDigit;
}

function main()
{
    let iValue = parseInt(122);
    console.log("Enter number :")
    readline  = require('readline')  
         
    Display(iValue)
    rl.close()
}
main()