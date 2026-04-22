# ==================
# Build asaması
# ==================
FROM eclipse-temurin:25-jdk AS build

WORKDIR /app

# pom.xml + maven wrapper once (cache için)
COPY pom.xml mvnw mvnw.cmd ./
COPY .mvn ./.mvn

# Wrapper'ı executable yap
RUN chmod +x mvnw

# Dependency'leri ön-indir
RUN ./mvnw dependency:go-offline

# Kaynak kodu kopyala
COPY src ./src

# Build
RUN ./mvnw package -DskipTests

# ==================
# Runtime asaması
# ==================
FROM eclipse-temurin:25-jre

WORKDIR /app

# Önceki asamadan .jar'ı kopyala
COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]
