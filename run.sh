echo "===================================="
echo "Starting Avernus"
echo "===================================="
python main.py &
BACK_PID=$!
npm run dev &
FRONT_PID=$!

echo "Backend PID: $BACK_PID"
echo "Frontend PID: $FRONT_PID"

trap "kill $BACK_PID $FRONT_PID" EXIT

wait