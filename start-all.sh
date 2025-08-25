#!/bin/bash

echo "启动智慧校园系统..."
echo

echo "1. 启动后端服务..."
cd backend
node server.js &
BACKEND_PID=$!
cd ..

echo "2. 启动前端管理页面..."
cd admin
npm run dev &
ADMIN_PID=$!
cd ..

echo "3. 启动前端用户页面..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo
echo "所有服务启动完成！"
echo "后端服务: http://localhost:3000"
echo "管理页面: http://localhost:3001"
echo "用户页面: http://localhost:8080"
echo
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
trap "echo '正在停止所有服务...'; kill $BACKEND_PID $ADMIN_PID $FRONTEND_PID; exit" INT
wait 