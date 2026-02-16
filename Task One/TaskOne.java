import java.util.Arrays;

public class TaskOne{
public static void main(String... args){


int[] myArray = {3,4,5,6,7};

System.out.println(Arrays.toString(addAndSubstractArray(myArray)));

} 

public static int[] addAndSubstractArray(int[] myArray){

for(int count = 0; count < myArray.length; count++){
if(count % 2 == 0){

myArray[count]  -= 2;

}else{

myArray[count] +=  1;


}

}
return myArray;
}

}
