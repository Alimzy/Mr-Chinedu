import java.util.ArrayList;

public class Highest{
    public static void main(String[] args){
        int[] myArray = {4,6,8};
        ArrayList<Integer> factor = new ArrayList<Integer>();

        for(int count = 0; count < myArray.length;count++){
            if(myArray[count] % count == 0){
                factor.add(myArray[count]);
            }
        }

        System.out.print(factor);

    }
}
