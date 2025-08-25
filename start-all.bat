@echo off
echo 启动智慧校园系统...
echo.

echo 1. 启动后端服务...
cd backend
start "Backend Server" cmd /k "node server.js"
cd ..

echo 2. 启动前端管理页面...
cd admin
start "Admin Frontend" cmd /k "npm run dev"
cd ..

echo 3. 启动前端用户页面...
cd frontend
start "User Frontend" cmd /k "npm run dev"
cd ..

echo.
echo 所有服务启动完成！
echo 后端服务: http://localhost:3000
echo 管理页面: http://localhost:3001
echo 用户页面: http://localhost:8080
echo.
pause 