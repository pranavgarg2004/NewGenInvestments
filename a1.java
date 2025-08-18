
import java.util.Scanner;

public class a1 {
    public static void main(String args[]){
        Scanner sc = new Scanner(System.in);
        int $ = 25;
        System.out.println("What is the nature of the ");
        System.out.print("Please Enter Your 1st Number : ");
        int a = sc.nextInt();  
        System.out.print("Please Enter Your 2st Number : ");
        int b = sc.nextInt();
        int sum= a + b;
        System.out.println( "Here is Your Sum Sir Please Check : " + sum);  

// Now we come to the area of circle part   
        System.out.print("Please Enter the radius of the Circle:");
        int r = sc.nextInt();
        double area = 3.14*r*r;
        System.out.println("Here is the area of the circle:" + area);
// typecasting part
        double z = 250.505;
        int y = (int)z;
        System.out.println(y);
    }
}