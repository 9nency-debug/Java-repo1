import java.io.BufferedInputStream;
import java.io.IOException;

public class Equalizer {
    private static class FastScanner {
        private final BufferedInputStream in = new BufferedInputStream(System.in);
        private final byte[] buffer = new byte[1 << 16];
        private int ptr = 0;
        private int len = 0;

        private int read() throws IOException {
            if (ptr >= len) {
                len = in.read(buffer);
                ptr = 0;
                if (len <= 0) {
                    return -1;
                }
            }
            return buffer[ptr++];
        }

        int nextInt() throws IOException {
            int c;
            do {
                c = read();
            } while (c <= ' ' && c != -1);

            int sign = 1;
            if (c == '-') {
                sign = -1;
                c = read();
            }

            int val = 0;
            while (c > ' ') {
                val = val * 10 + (c - '0');
                c = read();
            }
            return val * sign;
        }
    }

    public static void main(String[] args) throws Exception {
        FastScanner fs = new FastScanner();
        StringBuilder out = new StringBuilder();

        int t = fs.nextInt();
        while (t-- > 0) {
            int n = fs.nextInt();
            int k = fs.nextInt();

            long sum = 0;
            for (int i = 0; i < n; i++) {
                sum += fs.nextInt();
            }

            // Without special move, winner is decided by parity of total moves (sum).
            // If sum is odd, Shaunak already wins by normal play.
            boolean canWin = (sum % 2 == 1);

            if (!canWin) {
                // If he uses the special move on any of his turns, the board is overwritten
                // and Yash must play with exactly n*k remaining decrements.
                // So special move gives Shaunak a win iff n*k is even.
                canWin = ((long) n * k) % 2 == 0;
            }

            out.append(canWin ? "YES" : "NO").append('\n');
        }

        System.out.print(out);
    }
}
