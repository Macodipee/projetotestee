@ECHO OFF

SETLOCAL

set WRAPPER_JAR=".mvn\wrapper\maven-wrapper.jar"

IF NOT EXIST %WRAPPER_JAR% (
  ECHO Maven Wrapper JAR not found at %WRAPPER_JAR%
  EXIT /B 1
)

REM Define o diretório base do projeto (onde está o pom.xml)
IF NOT DEFINED MAVEN_PROJECTBASEDIR (
  set MAVEN_PROJECTBASEDIR=%CD%
)

set MAVEN_WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain
set JAVA_EXE=java

"%JAVA_EXE%" ^
  -Dmaven.multiModuleProjectDirectory="%MAVEN_PROJECTBASEDIR%" ^
  -cp %WRAPPER_JAR% %MAVEN_WRAPPER_LAUNCHER% %*

ENDLOCAL

